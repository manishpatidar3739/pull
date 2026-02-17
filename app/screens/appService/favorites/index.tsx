import React, { useState, useCallback, useContext, useEffect } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FavoritesView from './components/FavoritesView';
import { UserContext } from '../../../utils/UserContext';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';

interface FavoriteItem {
  id: string;
  timestamp: string;
  question: string;
  votes: number;
  comments: number;
  category: string;
  isFavorite: boolean;
  isLiked: boolean;
  options?: any[];
  creatorId?: string;
  friendName?: string;
  friendAvatar?: string;
  totalVotes?: number;
  hasVoted?: boolean;
  selectedOptionId?: string;
  likes?: number;
}

const FavoritesScreen = ({ navigation }: any) => {
  const { userData }: any = useContext(UserContext);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Format timestamp helper function (same as in other components)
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

  const handleBack = () => {
    navigation.goBack();
  };

  const fetchFavorites = useCallback(async (pageNum: number, isRefresh = false) => {
    if (!userData?.data?.tokens?.access) return;

    if (isRefresh) {
      setIsRefreshing(true);
    } else if (pageNum === 1) {
      setIsLoading(true);
    } else {
      setIsLoadingMore(true);
    }

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const url = pageNum === 1
        ? apiEndPoints.FAVORITE_POLLS
        : `${apiEndPoints.FAVORITE_POLLS}?page=${pageNum}`;
      const response = await apiCall('GET', url, null, headers);

      if (response?.status === 200) {
        const polls = response.data?.results || [];
        const transformedPolls: FavoriteItem[] = polls.map((poll: any) => ({
          id: String(poll.id),
          timestamp: formatTimestamp(poll.created_at),
          question: poll.question,
          votes: poll.total_votes || 0,
          comments: poll.total_comments || poll.comments_count || 0,
          category: poll.category?.name || poll.category || 'General',
          isFavorite: true,
          isLiked: poll.is_liked || true,
          options: (poll.choices || []).map((c: any) => ({
            id: String(c.id),
            text: c.text,
            percentage: c.percentage || 0,
            voteCount: c.votes_count || 0,
          })),
          creatorId: poll.created_by?.id ? String(poll.created_by.id) : undefined,
          friendName: poll.created_by?.display_name ||
            (poll.created_by?.first_name ? `${poll.created_by.first_name}${poll.created_by.last_name ? ' ' + poll.created_by.last_name : ''}` : '') ||
            poll.created_by?.username || 'User',
          friendAvatar: poll.created_by?.profile_pic ? (poll.created_by.profile_pic.startsWith('http') ? poll.created_by.profile_pic : `https://api.pullapp.net${poll.created_by.profile_pic}`) : undefined,
          totalVotes: poll.total_votes || 0,
          hasVoted: poll?.is_voted || false,
          selectedOptionId: (poll?.user_vote || poll?.user_choice || poll?.voted_choice || poll?.voted_choice_id) ? String((poll?.user_vote && typeof poll?.user_vote === 'object' ? poll?.user_vote.id : poll?.user_vote) || poll?.user_choice || poll?.voted_choice || poll?.voted_choice_id) : undefined,
          likes: poll?.total_likes || 0,
        }));

        if (isRefresh || pageNum === 1) {
          setFavorites(transformedPolls);
        } else {
          setFavorites((prev) => [...prev, ...transformedPolls]);
        }

        setHasMore(polls.length > 0 && response.data?.next !== null);
      }
    } catch (error) {
      console.error('Fetch favorites error:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
      setIsLoadingMore(false);
    }
  }, [userData]);

  useEffect(() => {
    fetchFavorites(1);
  }, [fetchFavorites]);

  const handleRefresh = useCallback(() => {
    setPage(1);
    fetchFavorites(1, true);
  }, [fetchFavorites]);

  const handleLoadMore = useCallback(() => {
    if (!isLoadingMore && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchFavorites(nextPage);
    }
  }, [isLoadingMore, hasMore, page, fetchFavorites]);

  const handleRemoveFavorite = useCallback(async (id: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('POST', (apiEndPoints as any).POLL_LIKE(id), null, headers);

      if (response?.status === 200 || response?.status === 201) {
        setFavorites((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (error) {
      console.error('Remove favorite error:', error);
    }
  }, [userData]);

  const handleCardPress = useCallback((item: FavoriteItem) => {
    const index = favorites.findIndex(p => p.id === item.id);
    // @ts-ignore
    navigation.navigate('ReelsFeed', {
      pulls: favorites.map(p => ({
        ...p,
        friendName: p.friendName || 'User',
        options: p.options || [],
        views: 0,
        shares: 0,
        isFavorite: true,
        likes: p.likes || 0,
        hasVoted: p.hasVoted || false,
        totalVotes: p.totalVotes || 0,
        selectedOptionId: p.selectedOptionId,
      })),
      initialIndex: index >= 0 ? index : 0,
      title: 'Favorites'
    });
  }, [navigation, favorites]);

  const renderListEmpty = useCallback(() => {
    if (isLoading) {
      return null;
    }
    return null; // Will be handled in the view
  }, [isLoading]);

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
          <FavoritesView
            favorites={favorites}
            isLoading={isLoading}
            isRefreshing={isRefreshing}
            isLoadingMore={isLoadingMore}
            onBack={handleBack}
            onRefresh={handleRefresh}
            onLoadMore={handleLoadMore}
            onRemoveFavorite={handleRemoveFavorite}
            onCardPress={handleCardPress}
            renderListEmpty={renderListEmpty}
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

export default FavoritesScreen;

