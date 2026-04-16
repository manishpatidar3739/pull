import React, { useState, useCallback, useContext, useEffect, useRef } from 'react';
import { useFocusEffect, useScrollToTop } from '@react-navigation/native';
import { View, StyleSheet, StatusBar, Modal, Text, TouchableOpacity, Image, TextInput, FlatList, KeyboardAvoidingView, Platform, DeviceEventEmitter } from 'react-native';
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
  DELETE_OPTION_ICON,
} from '../../../theme/constantImages';
import { Swipeable } from 'react-native-gesture-handler';
import { shareModalStyles } from './components/shareModalStyles';
import { styles as profileStyles } from './components/styles';
import { Fonts } from '../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../utils/scale';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { UserContext } from '../../../utils/UserContext';
import { getDateRangeParams, formatRelativeTimestamp } from '../../../utils/dateHelpers';
import SharePollModal from '../feed/components/SharePollModal';


// Format timestamp helper function


const ProfileScreen = ({ navigation, route }: any) => {
  const { signOut } = useAuth();
  const { userData }: any = useContext(UserContext);
  const flatListRef = useRef<FlatList>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  useScrollToTop(flatListRef);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [shareModalVisible, setShareModalVisible] = useState(false);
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
  const [nextPageUrl, setNextPageUrl] = useState<string | null>(null);
  const [isNextPageLoading, setIsNextPageLoading] = useState(false);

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
        const pollsData = data.polls || {};
        const polls = pollsData.results || data.polls || [];
        setNextPageUrl(pollsData.next || null);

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
          pullsCreated: profile?.profile?.total_polls_created || profile?.total_polls_created || profile?.stats?.pulls_count || profile?.stats?.pulls_created || polls.length || 0,
          followers: String(profile?.connections_count || profile?.stats?.connections_count || profile?.stats?.followers_count || 0),
          votesReceived: String(profile?.profile?.total_votes_received || profile?.total_votes_received || profile?.stats?.votes_received_count || profile?.stats?.votes_received || totalVotes),
        });

        // Update polls
        const transformedPolls: PullItem[] = polls.map((poll: any) => ({
          id: String(poll.id),
          timestamp: formatRelativeTimestamp(poll.created_at),
          question: poll.question,
          votes: poll.total_votes || 0,
          creatorId: poll.created_by?.id ? String(poll.created_by.id) : (userId ? String(userId) : undefined),
          friendName: poll.created_by?.display_name ||
            (poll.created_by?.first_name ? `${poll.created_by.first_name}${poll.created_by.last_name ? ' ' + poll.created_by.last_name : ''}` : '') ||
            poll.created_by?.username || calculatedFullName || 'User',
          friendAvatar: poll.created_by?.profile_pic ? (poll.created_by.profile_pic.startsWith('http') ? poll.created_by.profile_pic : `https://api.pullapp.net${poll.created_by.profile_pic}`) : profilePic,
          isLiked: poll.is_liked || false,
          options: (poll.choices || []).map((c: any) => ({
            id: String(c.id),
            text: c.text,
            percentage: c.percentage || 0,
            voteCount: c.votes_count || 0,
          })),
          totalVotes: poll.total_votes || 0,
          hasVoted: poll.is_voted || false,
          selectedOptionId: (poll.user_vote || poll.user_choice || poll.voted_choice || poll.voted_choice_id) ? String((poll.user_vote && typeof poll.user_vote === 'object' ? poll.user_vote.id : poll.user_vote) || poll.user_choice || poll.voted_choice || poll.voted_choice_id) : undefined,
          category: poll.category?.name || 'Uncategorized',
          likes: poll.total_likes || 0,
          shares: poll.total_shares || 0,
          comments: poll.total_comments || 0,
          isAnonymous: poll.is_anonymous || poll.created_by?.is_anonymous_poll || false,
        }));
        setUserPulls(transformedPolls);
      }
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [userData, selectedCategories, selectedSort, selectedDateRange]);

  const handleLoadMore = useCallback(async () => {
    if (!nextPageUrl || isNextPageLoading) return;

    try {
      setIsNextPageLoading(true);
      const accessToken = userData?.data?.tokens?.access;
      if (!accessToken) return;

      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', nextPageUrl, null, headers);

      if (response?.status === 200) {
        const data = response.data;
        const pollsData = data.polls || {};
        const polls = pollsData.results || [];
        setNextPageUrl(pollsData.next || null);

        const transformedPolls: PullItem[] = polls.map((poll: any) => ({
          id: String(poll.id),
          timestamp: formatRelativeTimestamp(poll.created_at),
          question: poll.question,
          votes: poll.total_votes || 0,
          creatorId: poll.created_by?.id ? String(poll.created_by.id) : (userData?.data?.user?.id ? String(userData?.data?.user?.id) : undefined),
          friendName: poll.created_by?.display_name ||
            (poll.created_by?.first_name ? `${poll.created_by.first_name}${poll.created_by.last_name ? ' ' + poll.created_by.last_name : ''}` : '') ||
            poll.created_by?.username || userProfile.username || 'User',
          friendAvatar: poll.created_by?.profile_pic ? (poll.created_by.profile_pic.startsWith('http') ? poll.created_by.profile_pic : `https://api.pullapp.net${poll.created_by.profile_pic}`) : undefined,
          isLiked: poll.is_liked || false,
          options: (poll.choices || []).map((c: any) => ({
            id: String(c.id),
            text: c.text,
            percentage: c.percentage || 0,
            voteCount: c.votes_count || 0,
          })),
          totalVotes: poll.total_votes || 0,
          hasVoted: poll.is_voted || false,
          selectedOptionId: (poll.user_vote || poll.user_choice || poll.voted_choice || poll.voted_choice_id) ? String((poll.user_vote && typeof poll.user_vote === 'object' ? poll.user_vote.id : poll.user_vote) || poll.user_choice || poll.voted_choice || poll.voted_choice_id) : undefined,
          category: poll.category?.name || 'Uncategorized',
          likes: poll.total_likes || 0,
          shares: poll.total_shares || 0,
          comments: poll.total_comments || 0,
          isAnonymous: poll.is_anonymous || poll.created_by?.is_anonymous_poll || false,
        }));

        setUserPulls((prev) => [...prev, ...transformedPolls]);
      }
    } catch (error) {
      console.error('Load more error:', error);
    } finally {
      setIsNextPageLoading(false);
    }
  }, [nextPageUrl, isNextPageLoading, userData, userProfile.username]);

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
      // Only show initial loader if we don't have profile data yet
      if (!userProfile.username) {
        handleRefresh(true);
        fetchFilterOptions();
      }
    }, [handleRefresh, fetchFilterOptions, userProfile.username])
  );

  useEffect(() => {
    // Listen for updates from ReelsFeed and update local state silently
    const subscription = DeviceEventEmitter.addListener('POLL_UPDATED', (payload) => {
      setUserPulls((prev) =>
        prev.map((p) => (p.id === payload.id ? { ...p, ...payload } : p))
      );
    });
    return () => subscription.remove();
  }, []);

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

  const handleWhatsApp = async () => {
    // Handled by SharePollModal
  };

  const handleInstagram = async () => {
    // Handled by SharePollModal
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
    const index = userPulls.findIndex(p => p.id === item.id);
    // @ts-ignore
    navigation.navigate('ReelsFeed', {
      pulls: userPulls.map(p => ({
        ...p,
        friendName: p.friendName || userProfile.username || 'User',
        options: p.options || [],
        views: 0,
        shares: p.shares || 0,
        isFavorite: false,
        likes: p.likes || 0,
        hasVoted: p.hasVoted || false,
        totalVotes: p.totalVotes || 0,
        selectedOptionId: p.selectedOptionId,
        isAnonymous: p.isAnonymous,
      })),
      initialIndex: index >= 0 ? index : 0,
      title: 'My Pulls',
      nextPageUrl: nextPageUrl
    });
  }, [navigation, userPulls, userProfile.username, nextPageUrl]);

  // Handle deep-linking from notifications
  useEffect(() => {
    // @ts-ignore
    const { pollId, openComments } = route.params || {};
    if (pollId && userPulls.length > 0) {
      const index = userPulls.findIndex(p => p.id === String(pollId));
      if (index !== -1) {
        // Clear params immediately to prevent navigation loops
        navigation.setParams({ pollId: undefined, openComments: undefined });

        // Automated navigation to ReelsFeed with the target pull focused
        const targetPull = userPulls[index];
        navigation.navigate('ReelsFeed', {
          pulls: userPulls.map(p => ({
            ...p,
            friendName: p.friendName || userProfile.username || 'User',
            options: p.options || [],
            views: 0,
            shares: p.shares || 0,
            isFavorite: false,
            likes: p.likes || 0,
            hasVoted: p.hasVoted || false,
            totalVotes: p.totalVotes || 0,
            selectedOptionId: p.selectedOptionId,
            isAnonymous: p.isAnonymous,
          })),
          initialIndex: index,
          title: 'My Pulls',
          autoOpenCommentsPollId: openComments ? pollId : undefined,
          nextPageUrl: nextPageUrl
        });
      }
    }
  }, [userPulls, route.params, navigation, userProfile.username, nextPageUrl]);

  const handleDeletePull = useCallback(async (id: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('DELETE', (apiEndPoints as any).POLL_DELETE(id), null, headers);

      if (response?.status === 200 || response?.status === 204) {
        showCustomAlertMessage('Success', 'Pull deleted successfully', 'success');
        // Update local state
        setUserPulls((prev) => prev.filter((item) => item.id !== id));
        handleRefresh(); // Refresh to update user stats from the server
      } else {
        showCustomAlertMessage('Error', 'Failed to delete pull', 'danger');
      }
    } catch (error) {
      console.error('Delete pull error:', error);
      showCustomAlertMessage('Error', 'An error occurred during deletion', 'danger');
    }
  }, [userData]);

  // Render Functions
  const renderPullCard = useCallback(({ item }: { item: PullItem }) => {
    let swipeableRef: Swipeable | null = null;
    const index = userPulls.findIndex((p) => p.id === item.id);

    const renderRightActions = () => {
      return (
        <View style={profileStyles.swipeActionsContainer}>
          <TouchableOpacity
            style={[profileStyles.swipeActionButton, profileStyles.swipeActionDelete]}
            onPress={() => {
              swipeableRef?.close();
              handleDeletePull(item.id);
            }}
          >
            <Image source={DELETE_OPTION_ICON} style={profileStyles.swipeActionIcon} />
          </TouchableOpacity>
        </View>
      );
    };

    return (
      <View style={profileStyles.cardWrapper}>
        {/* Timestamp - Outside the card */}
        <Text style={profileStyles.timestamp}>{item.timestamp}</Text>

        {/* Swipeable Wrapper */}
        <Swipeable
          ref={(ref) => {
            swipeableRef = ref;
          }}
          renderRightActions={renderRightActions}
          overshootRight={false}
          friction={2}
        >
          {/* Card */}
          <View style={profileStyles.card}>
            <TouchableOpacity
              style={profileStyles.cardContent}
              onPress={() => handleCardPress(item)}
              activeOpacity={0.8}
            >
              <View style={profileStyles.questionRow}>
                <Text style={profileStyles.questionText} numberOfLines={3}>
                  {item.question}
                </Text>
                <TouchableOpacity
                  style={profileStyles.starButton}
                  onPress={() => handleToggleLike(item.id)}
                >
                  <Image
                    source={item.isLiked ? STAR_FILLED_ICON : STAR_UNFILLED_ICON}
                    style={profileStyles.starIcon}
                  />
                </TouchableOpacity>
              </View>

              <View style={profileStyles.footer}>
                <Text style={profileStyles.votesText}>
                  {item.votes} <Text style={profileStyles.lightText}>Votes</Text>
                </Text>
                <Text style={profileStyles.commentsText}>
                  {item.comments} <Text style={profileStyles.lightText}>Comments</Text>
                </Text>
                <Text style={profileStyles.sharesText}>
                  {item.shares || 0} <Text style={profileStyles.lightText}>Shares</Text>
                </Text>
                <View style={profileStyles.categoryBadge}>
                  <Text style={profileStyles.categoryText} numberOfLines={1} ellipsizeMode="tail">
                    {item.category}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </Swipeable>
      </View>
    );
  }, [handleDeletePull, handleToggleLike, handleCardPress, userPulls]);
  // Filter pulls based on search query
  // Note: Backend filtering handles categories, but search is local for now or should be backend too?
  // If we rely on backend for everything, we should probably add search param to API.
  // For now, keeping local search filtering on top of fetched results.
  const filteredPulls = userPulls.filter((pull) =>
    pull.question.toLowerCase().includes(pullsSearchQuery.toLowerCase()) ||
    pull.category.toLowerCase().includes(pullsSearchQuery.toLowerCase())
  );


  const renderShareModal = () => {
    return (
      <SharePollModal
        visible={shareModalVisible}
        shareType="profile"
        contentId={userData?.data?.user?.id}
        onClose={handleCloseShareModal}
        onCopyLink={handleCopyLink}
        onShareTo={handleShareTo}
        onWhatsApp={handleWhatsApp}
        onInstagram={handleInstagram}
        onCopy={handleCopy}
      />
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
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
          keyboardVerticalOffset={Platform.OS === 'ios' ? verticalScale(0) : 0}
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
              searchQuery={pullsSearchQuery}
              onSearchChange={setPullsSearchQuery}
              onLoadMore={handleLoadMore}
              isNextPageLoading={isNextPageLoading}
              flatListRef={flatListRef}
            />
          </View>
        </KeyboardAvoidingView>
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
