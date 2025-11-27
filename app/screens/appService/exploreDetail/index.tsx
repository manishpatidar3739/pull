import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ExploreDetailView from './components/ExploreDetailView';
import { useNavigation, useRoute } from '@react-navigation/native';
import { STAR_FILLED_ICON, STAR_UNFILLED_ICON } from '../../../theme/constantImages';
import { styles as pullStyles } from './components/styles';

export interface PullItem {
  id: string;
  timestamp: string;
  question: string;
  votes: number;
  comments: number;
  category: string;
  isFavorite: boolean;
}

const ExploreDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { categoryName = 'Politics Pull', categoryId = '1' } = (route.params as any) || {};

  const [isRefreshing, setIsRefreshing] = useState(false);

  const [pulls, setPulls] = useState<PullItem[]>([
    {
      id: '1',
      timestamp: 'Today | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: categoryName.replace(' Pull', ''),
      isFavorite: false,
    },
    {
      id: '2',
      timestamp: '23 Sep, 25 | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: categoryName.replace(' Pull', ''),
      isFavorite: false,
    },
    {
      id: '3',
      timestamp: '22 Sep, 25 | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: categoryName.replace(' Pull', ''),
      isFavorite: true,
    },
    {
      id: '4',
      timestamp: '21 Sep, 25 | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: categoryName.replace(' Pull', ''),
      isFavorite: true,
    },
    {
      id: '5',
      timestamp: '20 Sep, 25 | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: categoryName.replace(' Pull', ''),
      isFavorite: false,
    },
  ]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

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
    setPulls((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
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
              <Text style={pullStyles.questionText} numberOfLines={2}>
                {item.question}
              </Text>
              <TouchableOpacity
                style={pullStyles.starButton}
                onPress={(e) => {
                  e.stopPropagation();
                  handleToggleFavorite(item.id);
                }}
              >
                <Image 
                  source={item.isFavorite ? STAR_FILLED_ICON : STAR_UNFILLED_ICON}
                  style={pullStyles.starIcon}
                />
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <View style={pullStyles.footer}>
              <Text style={pullStyles.votesText}>{item.votes} <Text style={pullStyles.lightText}>Votes</Text></Text>
              <Text style={pullStyles.commentsText}>{item.comments} <Text style={pullStyles.lightText}>Comments</Text></Text>
              <View style={pullStyles.categoryBadge}>
                <Text style={pullStyles.categoryIcon}>🏀</Text>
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
  }, [handleCardPress, handleToggleFavorite]);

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
            isRefreshing={isRefreshing}
            onBack={handleBack}
            onRefresh={handleRefresh}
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

