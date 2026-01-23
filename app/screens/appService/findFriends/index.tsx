import React, { useState, useCallback, useMemo, useEffect, useContext } from 'react';
import { View, StyleSheet, StatusBar, TouchableOpacity, Image, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FindFriendsView, { User } from './components/FindFriendsView';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { USER_AVATAR_ICON, STAR_FILLED_ICON, STAR_UNFILLED_ICON } from '../../../theme/constantImages';
import { styles as findFriendsStyles } from './components/styles';
import { styles as pullStyles } from '../exploreDetail/components/styles';
import { UserContext } from '../../../utils/UserContext';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';

export interface PullItem {
  id: string;
  timestamp: string;
  question: string;
  votes: number;
  comments: number;
  category: string;
  isFavorite: boolean;
  isLiked?: boolean;
  likesCount?: number;
}

const FindFriendsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { userData }: any = useContext(UserContext);
  const [activeTab, setActiveTab] = useState<'Pull' | 'User'>('Pull');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [pulls, setPulls] = useState<PullItem[]>([]);

  // Format timestamp helper
  const formatTimestamp = (dateString: string) => {
    if (!dateString) return 'Today | 10:00 am';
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
      const year = date.getFullYear().toString().slice(-2);
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');
      const ampm = date.getHours() >= 12 ? 'pm' : 'am';
      return `${day} ${month}, ${year} | ${hours}:${minutes} ${ampm}`;
    }
  };

  const fetchTrendingPulls = useCallback(async (pageNum: number, isRefresh = false) => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    if (isRefresh) {
      setIsRefreshing(true);
    } else if (pageNum === 1) {
      setIsLoading(true);
    } else {
      setIsLoadingMore(true);
    }

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const url = pageNum === 1
        ? apiEndPoints.TRENDING_POLLS
        : `${apiEndPoints.TRENDING_POLLS}?page=${pageNum}`;

      const response = await apiCall('GET', url, null, headers);

      if (response?.status === 200) {
        // Handle nested or flat response structure
        const apiData = response.data?.trending || response.data;
        let results: any[] = [];

        if (apiData) {
          if (Array.isArray(apiData)) {
            results = apiData;
          } else {
            // Only show trending array as requested
            results = apiData.trending || [];
          }
        }

        const transformed: PullItem[] = results.map((poll: any) => ({
          id: String(poll.id),
          timestamp: formatTimestamp(poll.created_at),
          question: poll.question,
          votes: poll.total_votes || 0,
          comments: poll.total_comments || 0,
          category: poll.category?.name || poll.category || 'General',
          isFavorite: poll.is_favorite || false,
          isLiked: poll.is_liked || false,
          likesCount: poll.total_likes || 0,
        }));

        if (isRefresh || pageNum === 1) {
          setPulls(transformed);
        } else {
          setPulls((prev) => [...prev, ...transformed]);
        }

        const nextUrl = response.data?.next || response.data?.data?.next;
        setHasMore(results.length > 0 && !!nextUrl);
      }
    } catch (error) {
      console.error('Fetch trending polls error:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
      setIsLoadingMore(false);
    }
  }, [userData]);

  useEffect(() => {
    if (activeTab === 'Pull') {
      fetchTrendingPulls(1);
    }
  }, [activeTab, fetchTrendingPulls]);

  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = useCallback(async () => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    setIsLoading(true);
    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', apiEndPoints.USERS_LIST, null, headers);

      if (response?.status === 200) {
        const results = response.data?.users || (Array.isArray(response.data) ? response.data : []);
        console.log(results);
        const transformed: User[] = results.map((user: any) => ({
          id: String(user.id),
          name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.display_name || user.username || 'User',
          bio: user.username || (user.is_following ? 'Following' : 'Not following'),
          avatar: user.profile?.profile_pic ? `https://api.pullapp.net${user.profile.profile_pic}` : (user.profile_pic ? `https://api.pullapp.net${user.profile_pic}` : undefined),
          isFollowing: user.is_followed || user.is_following || false,
          hasGreenBorder: false, // Default to false
        }));
        setUsers(transformed);
      }
    } catch (error) {
      console.error('Fetch users error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [userData]);

  useFocusEffect(
    useCallback(() => {
      if (activeTab === 'User') {
        fetchUsers();
      }
    }, [activeTab, fetchUsers])
  );

  useEffect(() => {
    if (activeTab === 'User') {
      fetchUsers();
    }
  }, [activeTab, fetchUsers]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleFollow = useCallback(async (userId: string) => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    const user = users.find(u => u.id === userId);
    if (!user) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('POST', (apiEndPoints as any).FOLLOW_TOGGLE, {
        target_user_id: userId,
        action: 'follow'
      }, headers);

      if (response?.status === 200 || response?.status === 201) {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === userId ? { ...u, isFollowing: !u.isFollowing } : u
          )
        );
      }
    } catch (error) {
      console.error('Follow/Unfollow error:', error);
    }
  }, [userData, users]);

  const handleMessage = useCallback((userId: string) => {
    const user = users.find(u => u.id === userId);
    if (!user) return;

    // @ts-ignore
    navigation.navigate('Chat', {
      contactName: user.name,
      contactId: user.id,
      contactAvatar: user.avatar,
      isGroupChat: false,
    });
  }, [navigation, users]);

  const handleUserPress = useCallback((userId: string) => {
    // @ts-ignore
    navigation.navigate('OtherUserPofile', { userId });
  }, [navigation]);

  const handleToggleFavorite = useCallback(async (id: string, e: any) => {
    e.stopPropagation();
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('POST', (apiEndPoints as any).POLL_FAVORITE(id), null, headers);

      if (response?.status === 200 || response?.status === 201) {
        setPulls((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
          )
        );
      }
    } catch (error) {
      console.error('Toggle favorite error:', error);
    }
  }, [userData]);

  const handleToggleLike = useCallback(async (id: string, e: any) => {
    e.stopPropagation();
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('POST', (apiEndPoints as any).POLL_LIKE(id), null, headers);

      if (response?.status === 200 || response?.status === 201) {
        setPulls((prev) =>
          prev.map((item) => {
            if (item.id === id) {
              const newIsLiked = !item.isLiked;
              const newCount = (item.likesCount || 0) + (newIsLiked ? 1 : -1);
              return { ...item, isLiked: newIsLiked, likesCount: newCount };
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
    // @ts-ignore
    navigation.navigate('PullResultDetail', { pollId: item.id });
  }, [navigation]);

  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  const handleRefresh = useCallback(() => {
    if (activeTab === 'Pull') {
      setPage(1);
      fetchTrendingPulls(1, true);
    }
  }, [activeTab, fetchTrendingPulls]);

  const handleLoadMore = useCallback(() => {
    if (activeTab === 'Pull' && !isLoading && !isRefreshing && !isLoadingMore && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchTrendingPulls(nextPage);
    }
  }, [activeTab, isLoading, isRefreshing, isLoadingMore, hasMore, page, fetchTrendingPulls]);

  // Filter pulls based on search query
  const filteredPulls = useMemo(() => {
    if (!searchQuery.trim()) {
      return pulls;
    }
    const query = searchQuery.toLowerCase().trim();
    return pulls.filter((pull) =>
      pull.question.toLowerCase().includes(query) ||
      pull.category.toLowerCase().includes(query)
    );
  }, [pulls, searchQuery]);

  // Filter users based on search query
  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) {
      return users;
    }
    const query = searchQuery.toLowerCase().trim();
    return users.filter((user) =>
      user.name.toLowerCase().includes(query) ||
      user.bio.toLowerCase().includes(query)
    );
  }, [users, searchQuery]);

  // Render Functions
  const renderPullCard = useCallback(({ item }: { item: PullItem }) => {
    return (
      <View style={pullStyles.cardWrapper}>
        {/* Timestamp - Outside the card */}
        <Text style={pullStyles.timestamp}>{item.timestamp}</Text>

        {/* Card */}
        <TouchableOpacity
          style={pullStyles.card}
          // onPress={() => handleCardPress(item)}
          activeOpacity={0.8}
        >
          <View style={pullStyles.cardContent}>
            {/* Question and Star */}
            <View style={pullStyles.questionRow}>
              <Text style={pullStyles.questionText} numberOfLines={2}>
                {item.question}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity
                  style={pullStyles.starButton}
                  onPress={(e) => handleToggleLike(item.id, e)}
                >
                  <Image
                    source={item.isLiked ? STAR_FILLED_ICON : STAR_UNFILLED_ICON}
                    style={pullStyles.starIcon}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Footer */}
            <View style={pullStyles.footer}>
              <Text style={pullStyles.votesText}>{item.votes} <Text style={pullStyles.lightText}>Votes</Text></Text>
              <Text style={pullStyles.commentsText}>{item.comments} <Text style={pullStyles.lightText}>Comments</Text></Text>
              <View style={pullStyles.categoryBadge}>
                <Text
                  style={pullStyles.categoryText}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {item.category}
                </Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  }, [handleCardPress, handleToggleFavorite, handleToggleLike]);

  const renderUserItem = useCallback(({ item }: { item: User }) => {
    return (
      <View style={findFriendsStyles.userItem}>
        <TouchableOpacity
          style={findFriendsStyles.userInfo}
          onPress={() => handleUserPress(item.id)}
          activeOpacity={0.7}
        >
          <View style={[
            findFriendsStyles.avatarContainer,
            item.hasGreenBorder && findFriendsStyles.avatarContainerGreen
          ]}>
            {item.avatar ? (
              <Image
                source={{ uri: item.avatar }}
                style={findFriendsStyles.avatar}
                resizeMode="cover"
              />
            ) : (
              <Text style={findFriendsStyles.avatarText}>
                {item.name.split(' ').filter(p => p.length > 0).slice(0, 2).map(p => p[0]?.toUpperCase()).join('') || item.name.charAt(0).toUpperCase()}
              </Text>
            )}
          </View>
          <View style={findFriendsStyles.textContainer}>
            <Text style={findFriendsStyles.name}>{item.name}</Text>
            <Text style={findFriendsStyles.bio} numberOfLines={2}>{item.bio}</Text>
          </View>
        </TouchableOpacity>

        <View style={findFriendsStyles.buttonsContainer}>
          {item.isFollowing ? (
            <TouchableOpacity
              style={findFriendsStyles.messageButton}
              onPress={() => handleMessage(item.id)}
              activeOpacity={0.7}
            >
              <Text style={findFriendsStyles.messageButtonText}>Message</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={findFriendsStyles.followButton}
              onPress={() => handleFollow(item.id)}
              activeOpacity={0.7}
            >
              <Text style={findFriendsStyles.followButtonText}>Follow</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }, [handleFollow, handleMessage, handleUserPress]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.safeArea}>
          <FindFriendsView
            activeTab={activeTab}
            onTabChange={setActiveTab}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onClearSearch={handleClearSearch}
            onBack={handleBack}
            users={filteredUsers}
            renderUserItem={renderUserItem}
            pulls={filteredPulls}
            renderPullCard={renderPullCard}
            isLoading={isLoading}
            isRefreshing={isRefreshing}
            isLoadingMore={isLoadingMore}
            onRefresh={handleRefresh}
            onLoadMore={handleLoadMore}
          />
        </View>
      </LinearGradient>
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

export default FindFriendsScreen;

