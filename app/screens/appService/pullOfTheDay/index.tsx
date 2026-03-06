import React, { useState, useCallback, useContext } from 'react';
import { View, StyleSheet, StatusBar, Text, TouchableOpacity, Image } from 'react-native';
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

  const fetchPOTD = useCallback(async () => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      setIsLoading(true);
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', apiEndPoints.POLL_OF_THE_DAY, null, headers);

      if (response?.status === 200 && response.data) {
        const potdData = response.data;
        const poll = potdData.poll || potdData;

        // Map API participation flags
        let selectedOptionId = (poll.user_vote && typeof poll.user_vote === 'object' ? poll.user_vote.id : poll.user_vote) ||
          poll.user_choice || poll.voted_choice || poll.voted_choice_id;

        if (selectedOptionId) {
          selectedOptionId = String(selectedOptionId);
        }

        const mappedItem: PullItem = {
          id: poll.id.toString(),
          timestamp: formatRelativeTimestamp(poll.created_at),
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
        };

        const today = new Date();
        const monthYear = today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase();

        setPullSections([
          {
            title: monthYear,
            data: [mappedItem],
          }
        ]);
      }
    } catch (error) {
      console.error('Fetch POTD error:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [userData]);

  const onFocusFetch = useCallback(() => {
    fetchPOTD();
  }, [fetchPOTD]);

  useFocusEffect(onFocusFetch);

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

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    fetchPOTD();
  }, [fetchPOTD]);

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
        views: 0,
        shares: 0,
        likes: p.isLiked ? 1 : 0, // Simplified for this view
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
            onBack={handleBack}
            onFilterPress={handleFilterPress}
            onRefresh={handleRefresh}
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
