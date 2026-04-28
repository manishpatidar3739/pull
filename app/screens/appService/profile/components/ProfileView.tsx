import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  RefreshControl,
  ListRenderItem,
  Platform,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { MENU_ICON, FILTER_ICON, SEARCH_ICON } from '../../../../theme/constantImages';
import { styles } from './styles';

export interface PullItem {
  id: string;
  timestamp: string;
  question: string;
  votes: number;
  comments: number;
  category: string;
  isFavorite: boolean;
  isLiked?: boolean;
  options?: any[];
  creatorId?: string;
  friendName?: string;
  friendAvatar?: string;
  totalVotes?: number;
  hasVoted?: boolean;
  selectedOptionId?: string;
  likes?: number;
  shares?: number;
  isAnonymous?: boolean;
}

export interface UserStats {
  pullsCreated: number;
  followers: string;
  votesReceived: string;
}

export interface UserProfile {
  username: string;
  fullName: string;
  avatar: string;
  profilePic?: string;
}

interface ProfileViewProps {
  userProfile: UserProfile;
  userStats: UserStats;
  userPulls: PullItem[];
  isLoading: boolean;
  isRefreshing: boolean;
  onMenuPress: () => void;
  onEditProfile: () => void;
  onShareProfile: () => void;
  onFilterPress: () => void;
  onFollowersPress: () => void;
  onRefresh: () => void;
  renderPullCard: ListRenderItem<PullItem>;
  // Search props
  searchQuery: string;
  onSearchChange: (text: string) => void;
  onLoadMore?: () => void;
  isNextPageLoading?: boolean;
  flatListRef?: any;
}

interface ProfileHeaderProps {
  userProfile: UserProfile;
  userStats: UserStats;
  userPulls: PullItem[];
  onEditProfile: () => void;
  onShareProfile: () => void;
  onFollowersPress: () => void;
  searchQuery: string;
  onSearchChange: (text: string) => void;
}

const ProfileHeader = React.memo(({
  userProfile,
  userStats,
  userPulls,
  onEditProfile,
  onShareProfile,
  onFollowersPress,
  searchQuery,
  onSearchChange,
}: ProfileHeaderProps) => (
  <View>
    {/* Profile Info Section */}
    <View style={styles.profileSection}>
      {/* Avatar */}
      <LinearGradient
        colors={['#4CAF50', '#2196F3']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.avatarGradient}
      >
        <View style={styles.avatarInner}>
          {userProfile?.profilePic ? (
            <Image
              source={{ uri: userProfile.profilePic }}
              style={{ width: '100%', height: '100%', borderRadius: 100 }}
              resizeMode="cover"
            />
          ) : (
            <Text style={styles.avatarText}>{userProfile?.avatar}</Text>
          )}
        </View>
      </LinearGradient>

      {/* Username and Full Name */}
      <Text style={styles.username}>{userProfile?.username}</Text>
      <Text style={styles.fullName}>{userProfile?.fullName}</Text>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{userStats.pullsCreated}</Text>
          <Text style={styles.statLabel}>Pulls Created</Text>
        </View>
        <View style={styles.statDivider} />
        <TouchableOpacity style={styles.statItem} onPress={onFollowersPress} activeOpacity={0.7}>
          <Text style={styles.statValue}>{userStats.followers}</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </TouchableOpacity>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{userStats.votesReceived}</Text>
          <Text style={styles.statLabel}>Votes Received</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={onEditProfile}>
          <Text style={styles.actionButtonText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}
          onPress={onShareProfile}
        >
          <Text style={styles.actionButtonText}>Share Profile</Text>
        </TouchableOpacity>
      </View>
    </View>

    {/* Your Pulls Header */}
    <View style={styles.pullsHeader}>
      <Text style={styles.pullsHeaderText}>User's Pulls</Text>
    </View>

    {/* Search Bar */}
    <View style={styles.searchContainer}>
      <View style={styles.searchBar}>
        <Image source={SEARCH_ICON} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search Pulls"
            placeholderTextColor="#677489"
            value={searchQuery}
            onChangeText={onSearchChange}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => onSearchChange('')}
              activeOpacity={0.7}
            >
              <View style={styles.clearButtonCircle}>
                <Text style={styles.clearButtonText}>✕</Text>
              </View>
            </TouchableOpacity>
          )}
      </View>
    </View>
  </View>
));

const ProfileView: React.FC<ProfileViewProps> = ({
  userProfile,
  userStats,
  userPulls,
  isLoading,
  isRefreshing,
  onMenuPress,
  onEditProfile,
  onShareProfile,
  onFilterPress,
  onFollowersPress,
  onRefresh,
  renderPullCard,
  searchQuery,
  onSearchChange,
  onLoadMore,
  isNextPageLoading,
  flatListRef,
}) => {
  const insets = useSafeAreaInsets();
  const keyExtractor = (item: PullItem) => item.id;

  const headerElement = React.useMemo(() => (
    <ProfileHeader
      userProfile={userProfile}
      userStats={userStats}
      userPulls={userPulls}
      onEditProfile={onEditProfile}
      onShareProfile={onShareProfile}
      onFollowersPress={onFollowersPress}
      searchQuery={searchQuery}
      onSearchChange={onSearchChange}
    />
  ), [userProfile, userStats, userPulls, onEditProfile, onShareProfile, onFollowersPress, searchQuery, onSearchChange]);

  return (
    <>
      {/* Header with Gradient */}
      {/* <LinearGradient
        colors={['#0E2A42', '#0E1928', '#0E1015']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        locations={[0, 0.5, 1]}
        style={styles.headerGradient}
      >
        <View style={[styles.statusBarSpacer, { height: insets.top }]} />

        <View style={styles.header}>
          <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
            <Image source={MENU_ICON} style={styles.menuIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient> */}

      <LinearGradient
        colors={['#0E2A42', '#0E1928', '#0E1015']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        locations={[0, 0.5, 1]}
        style={styles.headerGradient}
      >
        {/* Status Bar Spacer */}
        <View style={styles.statusBarSpacer} />

        <View style={styles.header}>
          <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
            <Image source={MENU_ICON} style={styles.menuIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <TouchableOpacity style={styles.searchIconButton} >
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <View style={styles.headerBorder} />

      {/* Content */}
      <FlatList
        ref={flatListRef}
        style={{ flex: 1 }}
        data={userPulls && Array.isArray(userPulls) ? userPulls : []}
        renderItem={renderPullCard}
        keyExtractor={keyExtractor}
        ListHeaderComponent={headerElement}
        contentContainerStyle={styles.flatListContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        ListEmptyComponent={() => (
          <View style={isLoading && !isRefreshing ? styles.loadingContainer : styles.emptyContainer}>
            {isLoading && !isRefreshing ? (
              <ActivityIndicator size="large" color="#4CAF50" />
            ) : (
              <Text style={styles.emptyText}>No pulls created yet</Text>
            )}
          </View>
        )}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor="#ffffff"
            colors={['#ffffff']}
          />
        }
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() => (
          isNextPageLoading ? (
            <View style={{ paddingVertical: 20 }}>
              <ActivityIndicator size="small" color="#4CAF50" />
            </View>
          ) : null
        )}
      />
    </>
  );
};

export default ProfileView;
