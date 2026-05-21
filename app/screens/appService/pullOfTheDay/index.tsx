import React, { useState, useCallback, useContext, useEffect } from 'react';
import { View, StyleSheet, StatusBar, Text, TouchableOpacity, Image, DeviceEventEmitter, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import PullOfTheDayView, { PullItem, PullSection } from './components/PullOfTheDayView';
import FilterModal from '../../../components/FilterModal';
import { STAR_FILLED_ICON, STAR_UNFILLED_ICON } from '../../../theme/constantImages';
import { styles as pullStyles } from './components/styles';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { UserContext } from '../../../utils/UserContext';
import { formatRelativeTimestamp } from '../../../utils/dateHelpers';

const PullOfTheDayScreen = ({ navigation }: any) => {
  const { userData } = useContext(UserContext);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [activeFilterTab, setActiveFilterTab] = useState<'sort' | 'dateRange' | 'categories'>('categories');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['General', 'Education / Learning']);
  const [pullSections, setPullSections] = useState<PullSection[]>([]);
  const [nextPageUrl, setNextPageUrl] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const isLoadingMoreRef = React.useRef(false);
  const lastRequestedPageRef = React.useRef<string | null>(null);

  const dedupePollItems = useCallback((sections: PullSection[]) => {
    const seen = new Set<string>();
    return sections.map(section => ({
      ...section,
      data: section.data.filter(item => {
        if (seen.has(item.id)) return false;
        seen.add(item.id);
        return true;
      })
    })).filter(section => section.data.length > 0);
  }, []);

  const fetchHistory = useCallback(async (targetUrl?: string | null, isRefresh = false) => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    // Prevent duplicate pagination requests
    if (!isRefresh && targetUrl && (isLoadingMoreRef.current || lastRequestedPageRef.current === targetUrl)) return;

    if (isRefresh) {
      setIsRefreshing(true);
      lastRequestedPageRef.current = null;
    } else if (!targetUrl) {
      setIsLoading(true);
    } else {
      setIsLoadingMore(true);
      isLoadingMoreRef.current = true;
      lastRequestedPageRef.current = targetUrl;
    }

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      let url = targetUrl || apiEndPoints.POLL_OF_THE_DAY_HISTORY;
      if (!targetUrl && selectedCategories.length > 0) {
        url = `${url}?categories=${selectedCategories.join(',')}`;
      }
      const response = await apiCall('GET', url, null, headers);

      if (response?.status === 200 && response.data) {
        const data = response.data;
        const results: any[] = data.results || (Array.isArray(data) ? data : []);

        const mappedPulls = results.map((poll: any) => {
          // Map API participation flags
          let selectedOptionId = (poll.user_vote && typeof poll.user_vote === 'object' ? poll.user_vote.id : poll.user_vote) ||
            poll.user_choice || poll.voted_choice || poll.voted_choice_id;

          if (selectedOptionId) {
            selectedOptionId = String(selectedOptionId);
          }

          // Safely parse potd_date
          let potdDateObj = new Date(poll.created_at);
          if (poll.potd_date) {
            const parts = poll.potd_date.split('-');
            if (parts.length === 3) {
              const y = parseInt(parts[0], 10);
              const m = parseInt(parts[1], 10) - 1;
              const d = parseInt(parts[2], 10);
              potdDateObj = new Date(y, m, d);
            }
          }

          const monthName = potdDateObj.toLocaleDateString('en-US', { month: 'short' });
          const dayNum = potdDateObj.getDate();
          const formattedTimestamp = poll.potd_date ? `${dayNum} ${monthName}` : formatRelativeTimestamp(poll.created_at);

          return {
            id: poll.id.toString(),
            timestamp: formattedTimestamp,
            question: poll.question,
            votes: poll.total_votes || 0,
            comments: poll.total_comments || poll.comments_count || 0,
            category: poll.category?.name || poll.category || 'General',
            isFavorite: poll.is_liked || false,
            isLiked: poll.is_liked || false,
            options: (poll.choices || []).map((c: any) => ({
              id: String(c.id),
              text: c.text,
              percentage: c.percentage || 0,
              voteCount: c.votes_count || 0,
            })),
            totalVotes: poll.total_votes || 0,
            hasVoted: poll.is_voted || !!selectedOptionId,
            selectedOptionId: selectedOptionId,
            creatorId: poll.created_by?.id ? String(poll.created_by.id) : undefined,
            friendName: poll.created_by?.display_name ||
              (poll.created_by?.first_name ? `${poll.created_by.first_name}${poll.created_by.last_name ? ' ' + poll.created_by.last_name : ''}` : '') ||
              poll.created_by?.username || 'User',
            friendAvatar: poll.created_by?.profile_pic ? (poll.created_by.profile_pic.startsWith('http') ? poll.created_by.profile_pic : `https://api.pullapp.net${poll.created_by.profile_pic}`) : undefined,
            createdAt: poll.created_at,
            potdDate: poll.potd_date || '',
            potdDateObj: potdDateObj,
            isExpired: poll.is_potd_expired || poll.potd_expired || false,
            isAnonymous: poll.is_anonymous || poll.created_by?.is_anonymous_poll || false,
          };
        });

        setPullSections(prevSections => {
          const allItems = isRefresh ? [...mappedPulls] : [
            ...prevSections.flatMap(s => s.data),
            ...mappedPulls
          ];

          // Deduplicate by ID
          const seen = new Set<string>();
          const uniqueItems = allItems.filter(item => {
            if (seen.has(item.id)) return false;
            seen.add(item.id);
            return true;
          });

          // Sort by potdDateObj descending (newest POTD first)
          uniqueItems.sort((a: any, b: any) => b.potdDateObj.getTime() - a.potdDateObj.getTime());

          const baseSections: PullSection[] = [];
          uniqueItems.forEach((mappedItem: any) => {
            const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
            const sectionTitle = `${monthNames[mappedItem.potdDateObj.getMonth()]} ${mappedItem.potdDateObj.getFullYear()}`.toUpperCase();

            const sectionIndex = baseSections.findIndex(s => s.title === sectionTitle);
            if (sectionIndex >= 0) {
              baseSections[sectionIndex].data.push(mappedItem);
            } else {
              baseSections.push({ title: sectionTitle, data: [mappedItem] });
            }
          });

          return baseSections;
        });

        setNextPageUrl(data.next || null);
        setHasMore(!!data.next);
      }
    } catch (error) {
      console.error('Fetch POTD history error:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
      setIsLoadingMore(false);
      isLoadingMoreRef.current = false;
    }
  }, [userData, dedupePollItems, selectedCategories]);

  useEffect(() => {
    // Listen for updates from ReelsFeed and update local state silently
    const subscription = DeviceEventEmitter.addListener('POLL_UPDATED', (payload) => {
      setPullSections((prev) =>
        prev.map((section) => ({
          ...section,
          data: section.data.map((p) => (p.id === payload.id ? { ...p, ...payload } : p))
        }))
      );
    });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    fetchHistory(null, true);
  }, [fetchHistory]);

  const handleRefresh = useCallback(async () => {
    fetchHistory(null, true);
  }, [fetchHistory]);

  const handleLoadMore = useCallback(() => {
    if (!isLoading && !isRefreshing && !isLoadingMore && hasMore && nextPageUrl) {
      fetchHistory(nextPageUrl);
    }
  }, [isLoading, isRefreshing, isLoadingMore, hasMore, nextPageUrl, fetchHistory]);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleFilterPress = () => {
    setFilterModalVisible(true);
  };

  const handleCloseFilter = () => {
    setFilterModalVisible(false);
  };

  const handleClearAll = () => {
    setSelectedCategories([]);
  };

  const handleApplyFilter = () => {
    // Apply filter logic here
    console.log('Applying filters:', selectedCategories);
    setFilterModalVisible(false);
    fetchHistory(null, true);
  };

  const handleFilterTabPress = (tab: 'sort' | 'dateRange' | 'categories') => {
    setActiveFilterTab(tab);
  };

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(category)) {
        return prev.filter((c) => c !== category);
      } else {
        return [...prev, category];
      }
    });
  };

  const handleToggleLike = useCallback(async (id: string) => {
    if (!userData?.data?.tokens?.access) return;

    // Optimistic update
    setPullSections((prev) => {
      if (!prev) return [];
      return prev.map((section) => ({
        ...section,
        data: section.data.map((item) =>
          item.id === id ? { ...item, isLiked: !item.isLiked, isFavorite: !item.isLiked } : item
        ),
      }));
    });

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      await apiCall('POST', (apiEndPoints as any).POLL_LIKE(id), null, headers);
    } catch (error) {
      console.error('Toggle like error:', error);
      // Revert if error? For now, just logging.
    }
  }, [userData]);

  const handleCardPress = useCallback((item: PullItem) => {
    const allPulls = pullSections.flatMap(s => s.data);
    const index = allPulls.findIndex(p => p.id === item.id);

    navigation.navigate('ReelsFeed', {
      pulls: allPulls.map(p => ({
        ...p,
        views: p.views || 0,
        shares: p.shares || 0,
        likes: p.isLiked ? 1 : (p.likes || 0),
        isAnonymous: p.isAnonymous,
        isExpired: p.isExpired,
      })),
      initialIndex: index >= 0 ? index : 0,
      title: 'Pull of the Day'
    });
  }, [navigation, pullSections]);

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
                  console.log('Toggled like for:', item.id, 'New state:', !item.isLiked);
                }}
              >
                <Image
                  source={item.isLiked ? STAR_FILLED_ICON : STAR_UNFILLED_ICON}
                  style={pullStyles.starIcon}
                  onError={() => console.log('Error loading icon for item:', item.id)}
                />
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <View style={pullStyles.footer}>
              <Text style={pullStyles.votesText}>{item.votes} <Text style={pullStyles.lightText}>Votes</Text></Text>
              <Text style={pullStyles.commentsText}>{item.comments} <Text style={pullStyles.lightText}>Comments</Text></Text>
              <View style={pullStyles.categoryBadge}>
                <Text style={pullStyles.categoryText}>{item.category}</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  }, [handleCardPress, handleToggleLike]);

  const renderSectionHeader = useCallback(({ section }: { section: PullSection }) => {
    console.log('DEBUG: renderSectionHeader called for section:', section.title);
    return (
      <View style={pullStyles.sectionHeaderContainer}>
        <View style={pullStyles.sectionHeaderLine} />
        <Text style={pullStyles.sectionHeaderText}>{section.title}</Text>
        <View style={pullStyles.sectionHeaderLine} />
      </View>
    );
  }, []);

  const renderListEmpty = useCallback(() => {
    if (isLoading) {
      return null;
    }
    return null;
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
          <PullOfTheDayView
            pullSections={pullSections}
            isLoading={isLoading}
            isRefreshing={isRefreshing}
            isLoadingMore={isLoadingMore}
            onBack={handleBack}
            onFilterPress={handleFilterPress}
            onRefresh={handleRefresh}
            onLoadMore={handleLoadMore}
            renderPullCard={renderPullCard}
            renderSectionHeader={renderSectionHeader}
            renderListEmpty={renderListEmpty}
          />
        </View>
      </LinearGradient>

      {/* Filter Modal */}
      <FilterModal
        visible={filterModalVisible}
        activeTab={activeFilterTab}
        selectedCategories={selectedCategories}
        onClose={handleCloseFilter}
        onClearAll={handleClearAll}
        onApply={handleApplyFilter}
        onTabPress={handleFilterTabPress}
        onCategoryToggle={handleCategoryToggle}
      />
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

export default PullOfTheDayScreen;
