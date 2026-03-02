import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import PullOfTheDayView, { PullItem, PullSection } from './components/PullOfTheDayView';
import FilterModal from '../../../components/FilterModal';
import { STAR_FILLED_ICON, STAR_UNFILLED_ICON } from '../../../theme/constantImages';
import { styles as pullStyles } from './components/styles';

const PullOfTheDayScreen = ({ navigation }: any) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [activeFilterTab, setActiveFilterTab] = useState<'sort' | 'dateRange' | 'categories'>('categories');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['General', 'Education / Learning']);
  const [pullSections, setPullSections] = useState<PullSection[]>([
    {
      title: 'SEPTEMBER 2025',
      data: [
        {
          id: 'sep1',
          timestamp: 'Today | 10:00 am',
          question: 'Is it ethical to have children, knowing they will inherit a world...',
          votes: 1088,
          comments: 345,
          category: 'Sports',
          isFavorite: false,
        },
        {
          id: 'sep2',
          timestamp: '23 Sep, 2025 | 10:00 am',
          question: 'Is it ethical to have children, knowing they will inherit a world...',
          votes: 1088,
          comments: 345,
          category: 'Sports',
          isFavorite: false,
        },
        {
          id: 'sep3',
          timestamp: '22 Sep, 2025 | 10:00 am',
          question: 'Is it ethical to have children, knowing they will inherit a world...',
          votes: 1088,
          comments: 345,
          category: 'Sports',
          isFavorite: false,
        },
        {
          id: 'sep4',
          timestamp: '21 Sep, 2025 | 10:00 am',
          question: 'Is it ethical to have children, knowing they will inherit a world...',
          votes: 1088,
          comments: 345,
          category: 'Sports',
          isFavorite: false,
        },
        {
          id: 'sep5',
          timestamp: '20 Sep, 2025 | 10:00 am',
          question: 'Is it ethical to have children, knowing they will inherit a world...',
          votes: 1088,
          comments: 345,
          category: 'Sports',
          isFavorite: true,
        },
      ],
    },
    {
      title: 'AUGUST 2025',
      data: [
        {
          id: 'aug1',
          timestamp: '31 Aug, 2025 | 10:00 am',
          question: 'Should social media companies be held responsible for mental health...',
          votes: 2156,
          comments: 489,
          category: 'Technology',
          isFavorite: false,
        },
        {
          id: 'aug2',
          timestamp: '30 Aug, 2025 | 10:00 am',
          question: 'Is remote work better for work-life balance?',
          votes: 1842,
          comments: 523,
          category: 'Career',
          isFavorite: true,
        },
        {
          id: 'aug3',
          timestamp: '29 Aug, 2025 | 10:00 am',
          question: 'Should AI replace human customer service representatives?',
          votes: 1567,
          comments: 412,
          category: 'Technology',
          isFavorite: false,
        },
        {
          id: 'aug4',
          timestamp: '28 Aug, 2025 | 10:00 am',
          question: 'Is college education still worth the cost?',
          votes: 1923,
          comments: 678,
          category: 'Education',
          isFavorite: false,
        },
      ],
    },
    {
      title: 'JULY 2025',
      data: [
        {
          id: 'jul1',
          timestamp: '31 Jul, 2025 | 10:00 am',
          question: 'Should governments ban single-use plastics?',
          votes: 2341,
          comments: 721,
          category: 'Environment',
          isFavorite: true,
        },
        {
          id: 'jul2',
          timestamp: '30 Jul, 2025 | 10:00 am',
          question: 'Is privacy more important than security?',
          votes: 1987,
          comments: 564,
          category: 'Politics',
          isFavorite: false,
        },
        {
          id: 'jul3',
          timestamp: '29 Jul, 2025 | 10:00 am',
          question: 'Should athletes be allowed to use performance-enhancing drugs?',
          votes: 1654,
          comments: 445,
          category: 'Sports',
          isFavorite: false,
        },
      ],
    },
  ]);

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
    try {
      // Simulate API call
      await new Promise<void>((resolve) => {
        setTimeout(() => resolve(), 1500);
      });
    } catch (error) {
      console.error('Refresh error:', error);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const handleToggleFavorite = useCallback((id: string) => {
    setPullSections((prev) => {
      if (!prev || !Array.isArray(prev)) return [];
      return prev.map((section) => ({
        ...section,
        data: Array.isArray(section.data) ? section.data.map((item) =>
          item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
        ) : [],
      }));
    });
  }, []);

  const handleCardPress = useCallback((item: PullItem) => {
    console.log('Card pressed:', item.id);
    // Navigate to poll details
  }, []);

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
                  handleToggleFavorite(item.id);
                  console.log('Toggled favorite for:', item.id, 'New state:', !item.isFavorite);
                }}
              >
                <Image
                  source={item.isFavorite ? STAR_FILLED_ICON : STAR_UNFILLED_ICON}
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
  }, [handleCardPress, handleToggleFavorite]);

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

