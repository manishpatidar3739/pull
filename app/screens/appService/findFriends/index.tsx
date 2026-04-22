import React, { useState, useCallback, useMemo, useEffect, useContext } from 'react';
import { View, StyleSheet, StatusBar, TouchableOpacity, Image, Text, KeyboardAvoidingView, Platform, DeviceEventEmitter } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FindFriendsView, { User } from './components/FindFriendsView';
import { useNavigation, useFocusEffect, useRoute } from '@react-navigation/native';
import { USER_AVATAR_ICON, STAR_FILLED_ICON, STAR_UNFILLED_ICON } from '../../../theme/constantImages';
import { styles as findFriendsStyles } from './components/styles';
import { styles as pullStyles } from '../exploreDetail/components/styles';
import { UserContext } from '../../../utils/UserContext';
import { trackVotedPoll } from '../../../utils/voteTracker';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { formatRelativeTimestamp } from '../../../utils/dateHelpers';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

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
  options?: any[];
  creatorId?: string;
  friendName?: string;
  friendAvatar?: string;
  totalVotes?: number;
  hasVoted?: boolean;
  selectedOptionId?: string;
  isAnonymous?: boolean;
  isGhost?: boolean;
}

const FindFriendsScreen: React.FC = () => {
  const navigation = useNavigation();
  const route: any = useRoute();
  const { userData }: any = useContext(UserContext);

  // States
  const [activeTab, setActiveTab] = useState<'Pull' | 'User'>(route.params?.initialTab || 'Pull');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [nextPullsPageUrl, setNextPullsPageUrl] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [pulls, setPulls] = useState<PullItem[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const isLoadingMoreRef = React.useRef(false);

  useEffect(() => {
    isLoadingMoreRef.current = isLoadingMore;
  }, [isLoadingMore]);

  // Format Helper


  // Callbacks
  const fetchTrendingPulls = useCallback(async (targetUrl?: string | null, isRefresh = false, search?: string) => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    if (isRefresh) setIsRefreshing(true);
    else if (!targetUrl) setIsLoading(true);
    else setIsLoadingMore(true);

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      let url = targetUrl || apiEndPoints.TRENDING_POLLS;

      // Append search parameter if present and not already in targetUrl
      if (search && !targetUrl) {
        url = `${url}?search=${encodeURIComponent(search)}`;
      }

      const response = await apiCall('GET', url, null, headers);

      if (response?.status === 200) {
        const data = response.data;
        const apiData = data?.trending ?? data;
        const results: any[] = Array.isArray(apiData)
          ? apiData
          : (apiData?.results || apiData?.trending || []);

        const transformed: PullItem[] = results.map((poll: any) => ({
          id: String(poll.id),
          timestamp: formatRelativeTimestamp(poll.created_at),
          question: poll.question,
          votes: poll.total_votes || 0,
          comments: poll.total_comments || 0,
          category: poll.category?.name || poll.category || 'General',
          isFavorite: poll.is_favorite || false,
          isLiked: poll.is_liked || false,
          likesCount: poll.total_likes || 0,
          options: (poll.choices || []).map((choice: any) => {
            const voteCount = choice.votes_count || 0;
            let percentage = choice.percentage;
            const currentTotalVotes = poll.total_votes || (poll.choices || []).reduce((sum: number, c: any) => sum + (c.votes_count || 0), 0);

            if (percentage === undefined || percentage === null || (percentage === 0 && voteCount > 0 && currentTotalVotes > 0)) {
              percentage = currentTotalVotes > 0 ? Math.round((voteCount / currentTotalVotes) * 100) : 0;
            }

            return {
              id: String(choice.id),
              text: choice.text,
              percentage: percentage || 0,
              voteCount: voteCount,
            };
          }),
          creatorId: poll.created_by?.id ? String(poll.created_by.id) : undefined,
          friendName: poll.created_by?.display_name ||
            (poll.created_by?.first_name ? `${poll.created_by.first_name}${poll.created_by.last_name ? ' ' + poll.created_by.last_name : ''}` : '') ||
            poll.created_by?.username || 'User',
          friendAvatar: poll.created_by?.profile_pic ? (poll.created_by.profile_pic.startsWith('http') ? poll.created_by.profile_pic : `https://api.pullapp.net${poll.created_by.profile_pic}`) : undefined,
          totalVotes: poll.total_votes || 0,
          hasVoted: poll.is_voted || false,
          selectedOptionId: (poll.user_vote || poll.user_choice || poll.voted_choice || poll.voted_choice_id) ? String((poll.user_vote && typeof poll.user_vote === 'object' ? poll.user_vote.id : poll.user_vote) || poll.user_choice || poll.voted_choice || poll.voted_choice_id) : undefined,
          isAnonymous: poll.is_anonymous || poll.created_by?.is_anonymous_poll || false,
          isGhost: false,
        }));

        if (isRefresh || !targetUrl) {
          setPulls(transformed);
        } else {
          setPulls((prev) => {
            const seen = new Set(prev.map((p) => p.id));
            const deduped = transformed.filter((p) => !seen.has(p.id));
            return [...prev, ...deduped];
          });
        }

        const nextUrl = data?.next || apiData?.next || data?.data?.next || null;
        setNextPullsPageUrl(nextUrl);
        setHasMore(!!nextUrl);
      }
    } catch (error) {
      console.error('Fetch trending pulls error:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
      setIsLoadingMore(false);
    }
  }, [userData]);

  const fetchUsers = useCallback(async (search?: string) => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    setIsLoading(true);
    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      let url = apiEndPoints.USERS_LIST;
      if (search) {
        url = `${url}?search=${encodeURIComponent(search)}`;
      }
      const response = await apiCall('GET', url, null, headers);

      if (response?.status === 200) {
        const results = response.data?.users || (Array.isArray(response.data) ? response.data : []);
        console.log("results", results)
        const transformed: User[] = results.map((user: any) => ({
          id: String(user.id),
          name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.display_name || user.username || 'User',
          bio: user.profile?.bio || "No bio available",
          avatar: user.profile?.profile_pic ? `https://api.pullapp.net${user.profile.profile_pic}` : (user.profile_pic ? `https://api.pullapp.net${user.profile_pic}` : undefined),
          isFollowing: user.i_follow || false,
          followsYou: user.they_follow || false,
          hasGreenBorder: false,
        }));
        setUsers(transformed);
      }
    } catch (error) {
      console.error('Fetch users error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [userData]);

  // Sync tab from params
  useEffect(() => {
    if (route.params?.initialTab) {
      setActiveTab(route.params.initialTab);
    }
  }, [route.params?.initialTab]);

  // Initial and Focus fetch
  useEffect(() => {
    if (activeTab === 'Pull') {
      if (pulls.length === 0 && !searchQuery) {
        fetchTrendingPulls(null, true);
      }
    } else {
      if (users.length === 0 && !searchQuery) {
        fetchUsers();
      }
    }
  }, [activeTab, fetchUsers, fetchTrendingPulls, pulls.length, users.length]);

  // Debounced Search Effect
  useEffect(() => {
    if (!searchQuery.trim()) {
      // Revert to initial state if search is cleared
      if (activeTab === 'Pull') {
        fetchTrendingPulls(null, true);
      } else {
        fetchUsers();
      }
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      if (activeTab === 'Pull') {
        fetchTrendingPulls(null, true, searchQuery);
      } else {
        fetchUsers(searchQuery);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, activeTab, fetchTrendingPulls, fetchUsers]);

  useEffect(() => {
    // Listen for updates from ReelsFeed and update local state silently
    const subscription = DeviceEventEmitter.addListener('POLL_UPDATED', (payload) => {
      setPulls((prev) =>
        prev.map((p) => (p.id === payload.id ? { ...p, ...payload } : p))
      );
    });
    return () => subscription.remove();
  }, []);

  // Handlers
  const handleBack = useCallback(() => navigation.goBack(), [navigation]);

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
        setUsers((prev) => prev.map((u) => u.id === userId ? { ...u, isFollowing: !u.isFollowing } : u));
      }
    } catch (error) {
      console.error('Follow toggle error:', error);
    }
  }, [userData, users]);

  const handleMessage = useCallback(async (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (!user || !userData?.data?.tokens?.access) return;

    try {
      setIsLoading(true);
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('PUT', apiEndPoints.DIRECT_CHAT_CREATE(userId), null, headers);

      if (response?.status === 200 || response?.status === 201) {
        // Handle potentially nested data in response body
        const chatRoom = response.data?.data || response.data;
        console.log('Chat room created FULL body:', JSON.stringify(response.data, null, 2));

        const extractedRoomId = chatRoom.id || chatRoom.room_id || chatRoom.room?.id;
        console.log('Extracted Room ID:', extractedRoomId);

        // @ts-ignore
        navigation.navigate('Chat', {
          contactName: user.name,
          contactStatus: user.bio,
          roomId: extractedRoomId, // Pass the chat room ID
          contactId: userId, // Pass the target user ID for profile fetching
          contactAvatar: user.avatar,
          isGroupChat: false,
          type: 'direct',
        });
      } else {
        console.error('Failed to create chat room. Status:', response?.status, 'Data:', response?.data);
        showCustomAlertMessage('Error', 'Failed to initiate chat', 'danger');
      }
    } catch (error: any) {
      console.error('Initiate chat error:', error);
      console.error('Error response:', error?.response?.data);
      showCustomAlertMessage('Error', 'Something went wrong while starting chat', 'danger');
    } finally {
      setIsLoading(false);
    }
  }, [navigation, users, userData]);

  const handleUserPress = useCallback((userId: string, userName?: string) => {
    if (String(userId) === String(userData?.data?.user?.id)) {
      // @ts-ignore
      navigation.navigate('MainTabs', { screen: 'Profile' });
    } else {
      // @ts-ignore
      navigation.navigate('OtherUserProfile', { userId, userName });
    }
  }, [navigation, userData]);

  const handleToggleLike = useCallback(async (id: string, e: any) => {
    e.stopPropagation();
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('POST', (apiEndPoints as any).POLL_LIKE(id), null, headers);
      if (response?.status === 200 || response?.status === 201) {
        setPulls((prev) => prev.map((item) => {
          if (item.id === id) {
            const newIsLiked = !item.isLiked;
            return { ...item, isLiked: newIsLiked, likesCount: (item.likesCount || 0) + (newIsLiked ? 1 : -1) };
          }
          return item;
        }));
      }
    } catch (error) {
      console.error('Toggle like error:', error);
    }
  }, [userData]);

  const handleRefresh = useCallback(() => {
    if (activeTab === 'Pull') {
      setNextPullsPageUrl(null);
      fetchTrendingPulls(null, true);
    } else {
      fetchUsers();
    }
  }, [activeTab, fetchTrendingPulls, fetchUsers]);

  const handleLoadMore = useCallback(() => {
    if (activeTab === 'Pull' && !isLoading && !isRefreshing && !isLoadingMoreRef.current && hasMore && nextPullsPageUrl) {
      fetchTrendingPulls(nextPullsPageUrl);
    }
  }, [activeTab, isLoading, isRefreshing, hasMore, nextPullsPageUrl, fetchTrendingPulls]);

  // Filters (Now primarily handles API-fetched results)
  const filteredPulls = useMemo(() => {
    // If we have an active search query but the API hasn't updated yet, 
    // we can still do a quick local filter for smooth UI feel, 
    // but the API results will replace these shortly.
    if (!searchQuery.trim()) return pulls;
    const query = searchQuery.toLowerCase().trim();
    const localFiltered = pulls.filter(p => p.question.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
    // If we have API results that match the search, they are already in 'pulls'
    return localFiltered.length > 0 ? localFiltered : pulls;
  }, [pulls, searchQuery]);

  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users;
    const query = searchQuery.toLowerCase().trim();
    const localFiltered = users.filter(u => u.name.toLowerCase().includes(query) || u.bio.toLowerCase().includes(query));
    return localFiltered.length > 0 ? localFiltered : users;
  }, [users, searchQuery]);

  // Render Helpers
  const renderPullCard = useCallback(({ item }: { item: PullItem }) => (
    <View style={pullStyles.cardWrapper}>
      <Text style={pullStyles.timestamp}>{item.timestamp}</Text>
      <TouchableOpacity style={pullStyles.card} activeOpacity={0.8} onPress={() => {
        const index = filteredPulls.findIndex(p => p.id === item.id);
        // @ts-ignore
        navigation.navigate('ReelsFeed', {
          pulls: filteredPulls.map(p => ({
            ...p,
            friendName: p.friendName || 'User',
            options: p.options || [],
            views: 0,
            shares: 0,
            isFavorite: p.isFavorite || false,
            likes: p.likesCount || 0,
            hasVoted: p.hasVoted || false,
            totalVotes: p.totalVotes || 0,
            selectedOptionId: p.selectedOptionId,
            isAnonymous: p.isAnonymous,
            isGhost: p.isGhost,
          })),
          initialIndex: index >= 0 ? index : 0,
          title: searchQuery.trim() ? 'Search Results' : 'Trending Pulls',
          nextPageUrl: nextPullsPageUrl
        });
      }}>
        <View style={pullStyles.cardContent}>
          <View style={pullStyles.questionRow}>
            <Text style={pullStyles.questionText} numberOfLines={2}>{item.question}</Text>
            <TouchableOpacity style={pullStyles.starButton} onPress={(e) => handleToggleLike(item.id, e)}>
              <Image source={item.isLiked ? STAR_FILLED_ICON : STAR_UNFILLED_ICON} style={pullStyles.starIcon} />
            </TouchableOpacity>
          </View>
          <View style={pullStyles.footer}>
            <Text style={pullStyles.votesText}>{item.votes} <Text style={pullStyles.lightText}>Votes</Text></Text>
            <Text style={pullStyles.commentsText}>{item.comments} <Text style={pullStyles.lightText}>Comments</Text></Text>
            <View style={pullStyles.categoryBadge}>
              <Text style={pullStyles.categoryText} numberOfLines={1} ellipsizeMode="tail">{item.category}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  ), [handleToggleLike, navigation, filteredPulls]);

  const renderUserItem = useCallback(({ item }: { item: User }) => (
    <View style={findFriendsStyles.userItem}>
      <TouchableOpacity style={findFriendsStyles.userInfo} onPress={() => handleUserPress(item.id, item.name)} activeOpacity={0.7}>
        <View style={[findFriendsStyles.avatarContainer, item.hasGreenBorder && findFriendsStyles.avatarContainerGreen]}>
          {item.avatar ? (
            <Image source={{ uri: item.avatar }} style={findFriendsStyles.avatar} resizeMode="cover" />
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
          <TouchableOpacity style={findFriendsStyles.messageButton} onPress={() => handleMessage(item.id)} activeOpacity={0.7}>
            <Text style={findFriendsStyles.messageButtonText}>Message</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={findFriendsStyles.followButton} onPress={() => handleFollow(item.id)} activeOpacity={0.7}>
            <Text style={findFriendsStyles.followButtonText}>
              {item.followsYou ? 'Follow Back' : 'Follow'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  ), [handleFollow, handleMessage, handleUserPress]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <LinearGradient colors={['#022D5B', '#01050E', '#0A1A09']} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={styles.gradient}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <View style={styles.safeArea}>
            <FindFriendsView
              activeTab={activeTab}
              onTabChange={setActiveTab}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onClearSearch={() => setSearchQuery('')}
              onBack={handleBack}
              onSwipeBackToFeed={() => {
                // // @ts-ignore
                // navigation.navigate('MainTabs', {
                //   screen: 'Feed',
                //   params: { initialTab: 'Friends' }
                // });
              }}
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
        </KeyboardAvoidingView>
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
