import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Platform,
  StatusBar,
  FlatList,
  ListRenderItem,
  RefreshControl,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  BACK_GREY_ICON,
  MENU_DOT_ICON,
  STAR_FILLED_ICON,
  STAR_UNFILLED_ICON,
  FILTER_ICON,
  SEARCH_ICON,
  PAGE_INFO,
} from '../../../../theme/constantImages';
import { styles } from './styles.tsx';

export interface UserProfile {
  username: string;
  fullName: string;
  avatar: string;
  isFollowing: boolean;
  followsYou: boolean;
  isBlocked: boolean;
  profilePic?: string;
  bio?: string;
}

export interface PullItem {
  id: string;
  timestamp: string;
  question: string;
  votes: number;
  comments: number;
  category: string;
  isLiked: boolean;
  options?: any[];
  creatorId?: string;
  friendName?: string;
  friendAvatar?: string;
  totalVotes?: number;
  hasVoted?: boolean;
  selectedOptionId?: string;
  likes?: number;
  shares?: number;
}

export interface UserStats {
  pullsCreated: number;
  followers: string;
  votesReceived: string;
}

interface OtherUserProfileViewProps {
  userId: string;
  userProfile: UserProfile;
  userStats: UserStats;
  userPulls: PullItem[];
  totalPullsCount: number;
  isLoading: boolean;
  isRefreshing: boolean;
  onBack: () => void;
  onMenuPress: () => void;
  onFollow: () => void;
  onMessage: () => void;
  onFilterPress: () => void;
  onFollowersPress: () => void;
  onRefresh: () => void;
  onToggleLike: (id: string) => void;
  onCardPress: (item: PullItem) => void;
  pullsSearchQuery: string;
  onPullsSearchChange: (query: string) => void;
  onBlockUser: () => void;
  onReportUser: () => void;
  onLoadMore?: () => void;
  isNextPageLoading?: boolean;
}

const OtherUserProfileView: React.FC<OtherUserProfileViewProps> = ({
  userId,
  userProfile,
  userStats,
  userPulls,
  totalPullsCount,
  isLoading,
  isRefreshing,
  onBack,
  onMenuPress,
  onFollow,
  onMessage,
  onFilterPress,
  onFollowersPress,
  onRefresh,
  onToggleLike,
  onCardPress,
  pullsSearchQuery,
  onPullsSearchChange,
  onBlockUser,
  onReportUser,
  onLoadMore,
  isNextPageLoading,
}) => {
  const flatListRef = useRef<FlatList>(null);

  // Scroll to top only when we navigate to a DIFFERENT user
  useEffect(() => {
    if (flatListRef.current) {
      flatListRef.current.scrollToOffset({ offset: 0, animated: false });
    }
  }, [userId]);

  const renderPullCard: ListRenderItem<PullItem> = ({ item }) => {
    return (
      <View style={styles.cardWrapper}>
        {/* Timestamp - Outside the card */}
        <Text style={styles.timestamp}>{item.timestamp}</Text>

        {/* Card */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => onCardPress(item)}
          activeOpacity={0.8}
        >
          <View style={styles.cardContent}>
            {/* Question and Star */}
            <View style={styles.questionRow}>
              <Text style={styles.questionText} numberOfLines={2}>
                {item.question}
              </Text>
              <TouchableOpacity
                style={styles.starButton}
                onPress={(e) => {
                  e.stopPropagation();
                  onToggleLike(item.id);
                }}
              >
                <Image
                  source={item.isLiked ? STAR_FILLED_ICON : STAR_UNFILLED_ICON}
                  style={styles.starIcon}
                />
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.votesText}>
                {item.votes} <Text style={styles.lightText}>Votes</Text>
              </Text>
              <Text style={styles.commentsText}>
                {item.comments} <Text style={styles.lightText}>Comments</Text>
              </Text>
              <Text style={styles.sharesText}>
                {item.shares || 0} <Text style={styles.lightText}>Shares</Text>
              </Text>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>{item.category}</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  const keyExtractor = (item: PullItem) => item.id;

  const renderHeader = () => {
    return (
      <>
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
          <Text style={styles.fullName}>{userProfile?.bio || 'No bio available'}</Text>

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
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: userProfile.isFollowing ? '#0081DF' : (userProfile.followsYou ? '#0081DF' : '#1CA234') }]} onPress={onFollow}>
              <Text style={styles.actionButtonText}>
                {userProfile.isFollowing ? 'Unfollow' : (userProfile.followsYou ? 'Follow Back' : 'Follow')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={onMessage}>
              <Text style={styles.actionButtonText}>Message</Text>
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
              value={pullsSearchQuery}
              onChangeText={onPullsSearchChange}
            />
            {pullsSearchQuery.length > 0 && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={() => onPullsSearchChange('')}
                activeOpacity={0.7}
              >
                <View style={styles.clearButtonCircle}>
                  <Text style={styles.clearButtonText}>✕</Text>
                </View>
              </TouchableOpacity>
            )}
          </View>
          {/* <TouchableOpacity style={styles.filterButton} onPress={onFilterPress}>
            <Image source={PAGE_INFO} style={styles.filterIconImage} />
          </TouchableOpacity> */}
        </View>
      </>
    );
  };

  return (
    <>
      {/* Header with Gradient */}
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
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{userProfile.username}</Text>
          <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
            <Image source={MENU_DOT_ICON} style={styles.menuIcon} />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      <FlatList
        ref={flatListRef}
        data={userPulls && Array.isArray(userPulls) ? userPulls : []}
        renderItem={renderPullCard}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.flatListContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={renderHeader}
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() => (
          isNextPageLoading ? (
            <View style={{ paddingVertical: 20 }}>
              <ActivityIndicator size="small" color="#4CAF50" />
            </View>
          ) : null
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No pulls found</Text>
          </View>
        )}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor="#ffffff"
          />
        }
        initialNumToRender={7}
        maxToRenderPerBatch={7}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
      />
      {isLoading && (
        <View style={styles.loaderOverlay}>
          <ActivityIndicator size="large" color="#4CAF50" />
        </View>
      )}
    </>
  );
};

export default OtherUserProfileView;

