import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ExploreDetailView from './components/ExploreDetailView';
import { useNavigation, useRoute } from '@react-navigation/native';
import { STAR_FILLED_ICON, STAR_UNFILLED_ICON } from '../../../theme/constantImages';
import { styles as pullStyles } from './components/styles';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { useAuth } from '../../../contexts/Auth';
import { UserContext } from '../../../utils/UserContext';
import { useContext } from 'react';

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
}

const ExploreDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { categoryName = 'Politics Pull', categoryId = '1' } = (route.params as any) || {};

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [pulls, setPulls] = useState<PullItem[]>([]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  // Format timestamp helper function
  const formatTimestamp = (dateString: string) => {
    if (!dateString) return 'Just now';
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    // Convert hours to 12-hour format
    const getFormattedTime = (dateObj: Date) => {
      let hours = dateObj.getHours();
      const minutes = dateObj.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'pm' : 'am';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      return `${hours}:${minutes} ${ampm}`;
    };

    if (diffDays === 0) {
      return `Today | ${getFormattedTime(date)}`;
    } else {
      const day = date.getDate();
      const month = date.toLocaleDateString('en-US', { month: 'short' });
      const year = date.getFullYear().toString();
      return `${day} ${month}, ${year} | ${getFormattedTime(date)}`;
    }
  };

  const { userData } = useContext(UserContext);

  const fetchCategoryPolls = useCallback(async () => {
    try {
      if (!categoryId) return;

      const accessToken = userData?.data?.tokens?.access;
      const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

      const response = await apiCall('GET',
        (apiEndPoints as any).POLL_BY_CATEGORY(categoryId),
        null,
        accessToken ? headers : null
      );

      if (response && response.data) {
        // Map API response to PullItem
        // Check for 'polls' key in response data based on common patterns
        const rawPulls = response.data.polls || (Array.isArray(response.data.results) ? response.data.results : response.data);
        const mappedPulls: PullItem[] = (Array.isArray(rawPulls) ? rawPulls : []).map((p: any) => ({
          id: String(p.id),
          timestamp: formatTimestamp(p.created_at),
          question: p.question,
          votes: p.total_votes || 0,
          comments: p.total_comments || 0,
          category: p.category?.name || categoryName.replace(' Pull', ''),
          isLiked: p.is_liked || false,
          options: (p.choices || []).map((c: any) => ({
            id: String(c.id),
            text: c.text,
            percentage: c.percentage || 0,
            voteCount: c.votes_count || 0,
          })),
          creatorId: p.created_by?.id ? String(p.created_by.id) : undefined,
          friendName: p.created_by?.display_name ||
            (p.created_by?.first_name ? `${p.created_by.first_name}${p.created_by.last_name ? ' ' + p.created_by.last_name : ''}` : '') ||
            p.created_by?.username || 'User',
          friendAvatar: p.created_by?.profile_pic ? (p.created_by.profile_pic.startsWith('http') ? p.created_by.profile_pic : `https://api.pullapp.net${p.created_by.profile_pic}`) : undefined,
          totalVotes: p.total_votes || 0,
          hasVoted: p.is_voted || false,
          selectedOptionId: (p.user_vote || p.user_choice || p.voted_choice || p.voted_choice_id) ? String((p.user_vote && typeof p.user_vote === 'object' ? p.user_vote.id : p.user_vote) || p.user_choice || p.voted_choice || p.voted_choice_id) : undefined,
          likes: p.total_likes || 0,
        }));
        setPulls(mappedPulls);
      }
    } catch (error) {
      console.error('Fetch Category Polls Error:', error);
    } finally {
      setIsRefreshing(false);
      setIsLoading(false);
    }
  }, [categoryId, categoryName, userData]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    fetchCategoryPolls();
  }, [fetchCategoryPolls]);

  // Initial load
  React.useEffect(() => {
    fetchCategoryPolls();
  }, [fetchCategoryPolls]);

  const handleToggleLike = useCallback(async (pullId: string) => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      // Optimistic update
      setPulls((prev) =>
        prev.map((item) =>
          item.id === pullId ? { ...item, isLiked: !item.isLiked } : item
        )
      );

      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('POST', (apiEndPoints as any).POLL_LIKE(pullId), null, headers);

      if (response?.status === 200 || response?.status === 201) {
        if (response.data?.is_liked !== undefined) {
          setPulls((prev) =>
            prev.map((item) =>
              item.id === pullId ? { ...item, isLiked: response.data.is_liked } : item
            )
          );
        }
      } else {
        // Revert if failed
        setPulls((prev) =>
          prev.map((item) =>
            item.id === pullId ? { ...item, isLiked: !item.isLiked } : item
          )
        );
      }
    } catch (error) {
      console.error('Toggle like error:', error);
      // Revert if failed
      setPulls((prev) =>
        prev.map((item) =>
          item.id === pullId ? { ...item, isLiked: !item.isLiked } : item
        )
      );
    }
  }, [userData]);

  const handleCardPress = useCallback((item: PullItem) => {
    const index = pulls.findIndex(p => p.id === item.id);
    // @ts-ignore
    navigation.navigate('ReelsFeed', {
      pulls: pulls.map(p => ({
        ...p,
        friendName: p.friendName || 'User', // Ensure required fields for PollCardItem
        options: p.options || [],
        views: 0, // Fallback
        shares: 0, // Fallback
        isFavorite: false, // Fallback
        selectedOptionId: p.selectedOptionId,
        likes: p.likes || 0,
        hasVoted: p.hasVoted || false,
        totalVotes: p.totalVotes || 0,
      })),
      initialIndex: index >= 0 ? index : 0,
      title: categoryName
    });
  }, [navigation, pulls, categoryName]);

  const handleSearchPress = useCallback(() => {
    // Navigate to FindFriends (Screenshot 4 view)
    // @ts-ignore
    navigation.navigate('FindFriends');
  }, [navigation]);

  // Render Functions
  const renderPullCard = useCallback(({ item }: { item: PullItem }) => {
    return (
      <View style={pullStyles.cardWrapper}>
        {/* Timestamp - Outside the card */}
        <Text style={pullStyles.timestamp}>{item.timestamp}</Text>

        {/* Card */}
        <TouchableOpacity
          style={pullStyles.card}
          onPress={() => handleCardPress(item)}
          activeOpacity={0.8}
        >
          <View style={pullStyles.cardContent}>
            {/* Question and Star */}
            <View style={pullStyles.questionRow}>
              <Text style={pullStyles.questionText} numberOfLines={3}>
                {item.question}
              </Text>
              <TouchableOpacity
                style={pullStyles.starButton}
                onPress={(e) => {
                  e.stopPropagation();
                  handleToggleLike(item.id);
                }}
              >
                <Image
                  source={item.isLiked ? STAR_FILLED_ICON : STAR_UNFILLED_ICON}
                  style={pullStyles.starIcon}
                />
              </TouchableOpacity>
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
  }, [handleCardPress, handleToggleLike]);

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
          <ExploreDetailView
            categoryName={categoryName}
            pulls={pulls}
            isLoading={isLoading}
            isRefreshing={isRefreshing}
            onBack={handleBack}
            onRefresh={handleRefresh}
            onSearchPress={handleSearchPress}
            renderPullCard={renderPullCard}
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

export default ExploreDetailScreen;

