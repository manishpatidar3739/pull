import React, { useState, useCallback, useContext, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, StyleSheet, StatusBar, Modal, Text, TouchableOpacity, Image, TextInput, FlatList } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ProfileView, { PullItem, UserStats, UserProfile } from './components/ProfileView';
import Sidebar from '../../../components/Sidebar';
import FilterModal from '../../../components/FilterModal';
import { useAuth } from '../../../contexts/Auth';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import {
  SEARCH_ICON,
  PROFILE_COPYLINK_ICON,
  PROFILE_SHARETO_ICON,
  PROFILE_WHATSAPP_ICON,
  PROFILE_INSTAGRAM_ICON,
  STAR_FILLED_ICON,
  STAR_UNFILLED_ICON,
  FILTER_ICON,
  PAGE_INFO,
} from '../../../theme/constantImages';
import { shareModalStyles } from './components/shareModalStyles';
import { styles as profileStyles } from './components/styles';
import { Fonts } from '../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../utils/scale';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { UserContext } from '../../../utils/UserContext';
import { getDateRangeParams } from '../../../utils/dateHelpers';

interface Contact {
  id: string;
  name: string;
  avatar: string;
}

// Format timestamp helper function
const formatTimestamp = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = date.getHours() >= 12 ? 'pm' : 'am';
    return `Today | ${hours}:${minutes} ${ampm}`;
  } else {
    const day = date.getDate();
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const year = date.getFullYear().toString();
    const hours = date.getHours() % 12 || 12;
    const hoursStr = hours.toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = date.getHours() >= 12 ? 'pm' : 'am';
    return `${day} ${month}, ${year} | ${hoursStr}:${minutes} ${ampm}`;
  }
};

const ProfileScreen = ({ navigation }: any) => {
  const { signOut } = useAuth();
  const { userData }: any = useContext(UserContext);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [shareModalVisible, setShareModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [pullsSearchQuery, setPullsSearchQuery] = useState('');
  const [activeFilterTab, setActiveFilterTab] = useState<'sort' | 'dateRange' | 'categories'>('categories');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSort, setSelectedSort] = useState<string>('');
  const [selectedDateRange, setSelectedDateRange] = useState<string>('');
  const [filterOptions, setFilterOptions] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    username: '',
    fullName: '',
    avatar: '',
  });

  const [userStats, setUserStats] = useState<UserStats>({
    pullsCreated: 0,
    followers: '0',
    votesReceived: '0',
  });

  const [userPulls, setUserPulls] = useState<PullItem[]>([]);

  const handleRefresh = useCallback(async (showInitialLoader = false) => {
    if (showInitialLoader) {
      setIsLoading(true);
    } else {
      setIsRefreshing(true);
    }

    try {
      const userId = userData?.data?.user?.id;
      if (!userData?.data?.tokens?.access || !userId) {
        setIsLoading(false);
        setIsRefreshing(false);
        return;
      }

      const headers = {
        Authorization: `Bearer ${userData?.data?.tokens?.access}`,
      };

      // Use OTHER_USER_PROFILE endpoint with current user ID for consistency
      let endpoint = (apiEndPoints as any).OTHER_USER_PROFILE(userId);

      // Append query parameters
      const params: string[] = [];
      if (selectedCategories.length > 0) {
        params.push(`categories=${selectedCategories.join(',')}`);
      }
      if (selectedSort) {
        params.push(`sort=${selectedSort}`);
      }
      if (selectedDateRange) {
        const { start_date, end_date } = getDateRangeParams(selectedDateRange);
        if (start_date) params.push(`start_date=${start_date}`);
        // if (end_date) params.push(`end_date=${end_date}`); // Optional, depending on backend requirement
      }

      if (params.length > 0) {
        endpoint += `?${params.join('&')}`;
      }

      const response = await apiCall('GET', endpoint, null, headers);

      if (response?.status === 200) {
        const data = response.data;
        const profile = data.profile;
        const polls = data.polls || [];

        // Update profile
        const displayName = profile?.display_name || '';
        const fullName = profile?.full_name || '';
        const firstName = profile?.first_name || '';
        const lastName = profile?.last_name || '';
        const username = profile?.username;

        const calculatedFullName = fullName || (firstName ? `${firstName} ${lastName}`.trim() : '') || displayName || username;

        const initials =
          calculatedFullName
            .split(' ')
            .filter((p: string) => p.length > 0)
            .slice(0, 2)
            .map((p: string) => p[0]?.toUpperCase())
            .join('') || 'AC';

        // Check both profile and nested profile object for profile_pic
        const profilePicPath = profile?.profile?.profile_pic || profile?.profile_pic;
        const profilePic = profilePicPath ? `https://api.pullapp.net${profilePicPath}` : undefined;

        setUserProfile({
          username: calculatedFullName, // Primary (Big text)
          fullName: username, // Secondary (Grey text)
          avatar: initials,
          profilePic: profilePic,
        });

        // Update stats
        const totalVotes = polls.reduce((acc: number, poll: any) => acc + (poll.total_votes || 0), 0);
        setUserStats({
          pullsCreated: profile?.stats?.pulls_count || profile?.stats?.pulls_created || polls.length || 0,
          followers: String(profile?.connections_count || profile?.stats?.connections_count || profile?.stats?.followers_count || 0),
          votesReceived: String(profile?.stats?.votes_received_count || profile?.stats?.votes_received || totalVotes),
        });

        // Update polls
        const transformedPolls: PullItem[] = polls.map((poll: any) => ({
          id: String(poll.id),
          timestamp: formatTimestamp(poll.created_at),
          question: poll.question,
          votes: poll.total_votes || 0,
          comments: poll.total_comments || poll.comments_count || 0,
          category: poll.category?.name || poll.category || 'General',
          isFavorite: false,
          isLiked: poll.is_liked || false,
        }));
        setUserPulls(transformedPolls);
      }
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [userData, selectedCategories, selectedSort, selectedDateRange]);

  const fetchFilterOptions = useCallback(async () => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', apiEndPoints.POLL_FILTERS, null, headers);
      if (response?.status === 200) {
        setFilterOptions(response.data);
      }
    } catch (error) {
      console.error('Fetch filter options error:', error);
    }
  }, [userData]);

  useFocusEffect(
    useCallback(() => {
      // Show initial loader only if we don't have profile data yet
      const needsInitialLoad = !userProfile.username;
      handleRefresh(needsInitialLoad);
      fetchFilterOptions();
    }, [handleRefresh, fetchFilterOptions])
  );

  const handleMenuPress = () => {
    setSidebarVisible(true);
  };

  const handleCloseSidebar = () => {
    setSidebarVisible(false);
  };

  const handleLogout = async () => {
    try {
      setSidebarVisible(false);
      await signOut();
      // showCustomAlertMessage('Success', 'Logged out successfully', 'success');
    } catch (error: any) {
      showCustomAlertMessage('Error', error.message || 'Failed to logout', 'danger');
    }
  };

  const handleEditProfile = () => {
    // @ts-ignore
    navigation.navigate('EditProfile');
  };

  const handleShareProfile = () => {
    setShareModalVisible(true);
  };

  const handleFollowersPress = () => {
    // @ts-ignore
    navigation.navigate('Followers', {
      userId: userData?.data?.user?.id,
      type: 'followers'
    });
  };

  const handleCloseShareModal = () => {
    setShareModalVisible(false);
    setSearchQuery('');
  };

  const handleCopyLink = () => {
    console.log('Copy Link');
    // Implement copy link functionality
    // showCustomAlertMessage('Success', 'Link copied to clipboard', 'success');
  };

  const handleShareTo = () => {
    console.log('Share to');
    // Implement native share
  };

  const handleWhatsApp = () => {
    console.log('WhatsApp');
    // Implement WhatsApp share
  };

  const handleInstagram = () => {
    console.log('Instagram');
    // Implement Instagram share
  };

  const handleCopy = () => {
    console.log('Copy');
    // Implement copy functionality
    // showCustomAlertMessage('Success', 'Profile link copied', 'success');
  };

  const handleFilterPress = () => {
    setFilterModalVisible(true);
  };

  const handleCloseFilter = () => {
    setFilterModalVisible(false);
  };

  const handleClearAll = () => {
    setSelectedCategories([]);
    setSelectedSort('');
    setSelectedDateRange('');
  };

  const handleApplyFilter = () => {
    setFilterModalVisible(false);
    handleRefresh(true);
  };

  const handleFilterTabPress = (tab: 'sort' | 'dateRange' | 'categories') => {
    setActiveFilterTab(tab);
  };

  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryId)) {
        return prev.filter((c) => c !== categoryId);
      } else {
        return [...prev, categoryId];
      }
    });
  };

  const handleSortSelect = (sortId: string) => {
    setSelectedSort(sortId);
  };

  const handleDateRangeSelect = (rangeId: string) => {
    setSelectedDateRange(rangeId);
  };

  const handleToggleLike = useCallback(async (id: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('POST', (apiEndPoints as any).POLL_LIKE(id), null, headers);

      if (response?.status === 200 || response?.status === 201) {
        setUserPulls((prev) =>
          prev.map((item) => {
            if (item.id === id) {
              // Toggle isLiked based on current state or response if available
              // Use !item.isLiked for immediate feedback
              return { ...item, isLiked: !item.isLiked };
            }
            return item;
          })
        );
      }
    } catch (error) {
      console.error('Toggle like error:', error);
    }
  }, [userData]);

  const handleCardPress = useCallback((item: PullItem) => {
    console.log('Card pressed:', item.id);
    // Navigate to poll details
  }, []);

  // Render Functions
  const renderPullCard = useCallback(({ item }: { item: PullItem }) => {
    return (
      <View style={profileStyles.cardWrapper}>
        {/* Timestamp - Outside the card */}
        <Text style={profileStyles.timestamp}>{item.timestamp}</Text>

        {/* Card */}
        <TouchableOpacity
          style={profileStyles.card}
          onPress={() => handleCardPress(item)}
          activeOpacity={0.8}
        >
          <View style={profileStyles.cardContent}>
            {/* Question and Star */}
            <View style={profileStyles.questionRow}>
              <Text style={profileStyles.questionText} numberOfLines={2}>
                {item.question}
              </Text>
              <TouchableOpacity
                style={profileStyles.starButton}
                onPress={(e) => {
                  e.stopPropagation();
                  handleToggleLike(item.id);
                }}
              >
                <Image
                  source={item.isLiked ? STAR_FILLED_ICON : STAR_UNFILLED_ICON}
                  style={profileStyles.starIcon}
                />
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <View style={profileStyles.footer}>
              <Text style={profileStyles.votesText}>{item.votes} <Text style={profileStyles.lightText}>Votes</Text></Text>
              <Text style={profileStyles.commentsText}>{item.comments} <Text style={profileStyles.lightText}>Comments</Text></Text>
              <View style={profileStyles.categoryBadge}>
                <Text style={profileStyles.categoryText}>{item.category}</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  }, [handleCardPress]);
  const renderHeader = useCallback(() => {
    return (
      <View>
        {/* Profile Info Section */}
        <View style={profileStyles.profileSection}>
          {/* Avatar */}
          <LinearGradient
            colors={['#4CAF50', '#2196F3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={profileStyles.avatarGradient}
          >
            <View style={profileStyles.avatarInner}>
              {userProfile?.profilePic ? (
                <Image
                  source={{ uri: userProfile.profilePic }}
                  style={{ width: '100%', height: '100%', borderRadius: 100 }}
                  resizeMode="cover"
                />
              ) : (
                <Text style={profileStyles.avatarText}>{userProfile?.avatar}</Text>
              )}
            </View>
          </LinearGradient>

          {/* Username and Full Name */}
          <Text style={profileStyles.username}>{userProfile?.username}</Text>
          <Text style={profileStyles.fullName}>{userProfile?.fullName}</Text>

          {/* Stats */}
          <View style={profileStyles.statsContainer}>
            <View style={profileStyles.statItem}>
              <Text style={profileStyles.statValue}>{userStats.pullsCreated}</Text>
              <Text style={profileStyles.statLabel}>Pulls Created</Text>
            </View>
            <View style={profileStyles.statDivider} />
            <TouchableOpacity style={profileStyles.statItem} onPress={handleFollowersPress} activeOpacity={0.7}>
              <Text style={profileStyles.statValue}>{userStats.followers}</Text>
              <Text style={profileStyles.statLabel}>Followers</Text>
            </TouchableOpacity>
            <View style={profileStyles.statDivider} />
            <View style={profileStyles.statItem}>
              <Text style={profileStyles.statValue}>{userStats.votesReceived}</Text>
              <Text style={profileStyles.statLabel}>Votes Received</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={profileStyles.actionsContainer}>
            <TouchableOpacity style={profileStyles.actionButton} onPress={handleEditProfile}>
              <Text style={profileStyles.actionButtonText}>Edit Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={profileStyles.actionButton} onPress={handleShareProfile}>
              <Text style={profileStyles.actionButtonText}>Share Profile</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Your Pulls Header */}
        <View style={profileStyles.pullsHeader}>
          <Text style={profileStyles.pullsHeaderText}>User's Pulls ({userPulls.length})</Text>
        </View>

        {/* Search Bar */}
        <View style={profileStyles.searchContainer}>
          <View style={profileStyles.searchBar}>
            <Image source={SEARCH_ICON} style={profileStyles.searchIcon} />
            <TextInput
              style={profileStyles.searchInput}
              placeholder="Search Pulls"
              placeholderTextColor="#677489"
              value={pullsSearchQuery}
              onChangeText={setPullsSearchQuery}
            />
          </View>
          {/* <TouchableOpacity style={profileStyles.filterButton} onPress={handleFilterPress}>
            <Image source={PAGE_INFO} style={profileStyles.filterIconImage} />
          </TouchableOpacity> */}
        </View>
      </View>
    );
  }, [userProfile, userStats, userPulls, pullsSearchQuery, handleEditProfile, handleShareProfile, handleFollowersPress, handleFilterPress]);

  // Sample Contacts Data
  const contacts: Contact[] = [
    { id: '1', name: 'Jhon Edwert', avatar: '' },
    { id: '2', name: 'Jhon Edwert', avatar: '' },
    { id: '3', name: 'Jhon Edwert', avatar: '' },
    { id: '4', name: 'Jhon Edwert', avatar: '' },
    { id: '5', name: 'Jhon Edwert', avatar: '' },
    { id: '6', name: 'Jhon Edwert', avatar: '' },
    { id: '7', name: 'Jhon Edwert', avatar: '' },
    { id: '8', name: 'Jhon Edwert', avatar: '' },
    { id: '9', name: 'Jhon Edwert', avatar: '' },
    { id: '10', name: 'Jhon Edwert', avatar: '' },
    { id: '11', name: 'Jhon Edwert', avatar: '' },
    { id: '12', name: 'Jhon Edwert', avatar: '' },
  ];

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter pulls based on search query
  // Note: Backend filtering handles categories, but search is local for now or should be backend too?
  // If we rely on backend for everything, we should probably add search param to API.
  // For now, keeping local search filtering on top of fetched results.
  const filteredPulls = userPulls.filter((pull) =>
    pull.question.toLowerCase().includes(pullsSearchQuery.toLowerCase()) ||
    pull.category.toLowerCase().includes(pullsSearchQuery.toLowerCase())
  );

  // Share Modal Render Functions
  const renderContactItem = ({ item }: { item: Contact }) => {
    return (
      <TouchableOpacity style={shareModalStyles.contactItem} activeOpacity={0.7}>
        <View style={shareModalStyles.contactAvatar}>
          <Text style={{ color: '#ffffff', fontSize: moderateScale(20), fontFamily: Fonts.semiBold }}>
            {item.name.substring(0, 2).toUpperCase()}
          </Text>
        </View>
        <Text style={shareModalStyles.contactName} numberOfLines={1}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderShareModal = () => {
    return (
      <Modal
        visible={shareModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={handleCloseShareModal}
      >
        <TouchableOpacity
          style={shareModalStyles.modalOverlay}
          activeOpacity={1}
          onPress={handleCloseShareModal}
        >
          <TouchableOpacity
            style={shareModalStyles.modalContainer}
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Search Bar */}
            <View style={shareModalStyles.searchContainer}>
              <View style={shareModalStyles.searchBar}>
                <Image source={SEARCH_ICON} style={shareModalStyles.searchIcon} />
                <TextInput
                  style={shareModalStyles.searchInput}
                  placeholder="Search"
                  placeholderTextColor="#677489"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>
            </View>

            <View style={shareModalStyles.divider} />

            {/* Contacts Grid */}
            <FlatList
              data={filteredContacts}
              renderItem={renderContactItem}
              keyExtractor={(item) => item.id}
              numColumns={3}
              style={shareModalStyles.contactsContainer}
              contentContainerStyle={shareModalStyles.contactsGrid}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <View style={shareModalStyles.emptyContainer}>
                  <Text style={shareModalStyles.emptyText}>No contacts found</Text>
                </View>
              }
            />

            <View style={shareModalStyles.divider} />

            {/* Action Buttons */}
            <View style={shareModalStyles.actionsContainer}>
              <TouchableOpacity
                style={shareModalStyles.actionItem}
                onPress={handleCopyLink}
                activeOpacity={0.7}
              >
                <View style={[shareModalStyles.actionButton]}>
                  <Image source={PROFILE_COPYLINK_ICON} style={shareModalStyles.actionIcon} />
                </View>
                <Text style={shareModalStyles.actionLabel}>Copy Link</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={shareModalStyles.actionItem}
                onPress={handleShareTo}
                activeOpacity={0.7}
              >
                <View style={[shareModalStyles.actionButton]}>
                  <Image source={PROFILE_SHARETO_ICON} style={shareModalStyles.actionIcon} />
                </View>
                <Text style={shareModalStyles.actionLabel}>Share to...</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={shareModalStyles.actionItem}
                onPress={handleWhatsApp}
                activeOpacity={0.7}
              >
                <View style={[shareModalStyles.actionButton]}>
                  <Image source={PROFILE_WHATSAPP_ICON} style={shareModalStyles.actionIcon} />
                </View>
                <Text style={shareModalStyles.actionLabel}>WhatsApp</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={shareModalStyles.actionItem}
                onPress={handleInstagram}
                activeOpacity={0.7}
              >
                <View
                  style={[shareModalStyles.actionButton]}>
                  <Image source={PROFILE_INSTAGRAM_ICON} style={shareModalStyles.actionIcon} />
                </View>
                <Text style={shareModalStyles.actionLabel}>Instagram</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={shareModalStyles.actionItem}
                onPress={handleCopy}
                activeOpacity={0.7}
              >
                <View style={[shareModalStyles.actionButton]}>
                  <Image source={PROFILE_COPYLINK_ICON} style={shareModalStyles.actionIcon} />
                </View>
                <Text style={shareModalStyles.actionLabel}>Copy</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        locations={[0, 0.5, 1]}
        style={styles.gradient}
      >
        <View style={styles.safeArea}>
          <ProfileView
            userProfile={userProfile}
            userStats={userStats}
            userPulls={filteredPulls}
            isLoading={isLoading}
            isRefreshing={isRefreshing}
            onMenuPress={handleMenuPress}
            onEditProfile={handleEditProfile}
            onShareProfile={handleShareProfile}
            onFilterPress={handleFilterPress}
            onFollowersPress={handleFollowersPress}
            onRefresh={handleRefresh}
            renderPullCard={renderPullCard}
            renderHeader={renderHeader}
          />
        </View>
      </LinearGradient>

      {/* Sidebar */}
      <Sidebar
        visible={sidebarVisible}
        onClose={handleCloseSidebar}
        onLogout={handleLogout}
        currentTab="Profile"
      />

      {/* Filter Modal */}
      <FilterModal
        visible={filterModalVisible}
        activeTab={activeFilterTab}
        selectedCategories={selectedCategories}
        selectedSort={selectedSort}
        selectedDateRange={selectedDateRange}
        filterOptions={filterOptions}
        onClose={handleCloseFilter}
        onClearAll={handleClearAll}
        onApply={handleApplyFilter}
        onTabPress={handleFilterTabPress}
        onCategoryToggle={handleCategoryToggle}
        onSortSelect={handleSortSelect}
        onDateRangeSelect={handleDateRangeSelect}
      />

      {/* Share Modal */}
      {renderShareModal()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#022D5B',
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
});

export default ProfileScreen;
