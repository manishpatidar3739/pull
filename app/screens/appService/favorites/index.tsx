import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FavoritesView from './components/FavoritesView';

interface FavoriteItem {
  id: string;
  timestamp: string;
  question: string;
  votes: number;
  comments: number;
  category: string;
}

const FavoritesScreen = ({ navigation }: any) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([
    {
      id: '1',
      timestamp: 'Today | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: 'Sports',
    },
    {
      id: '2',
      timestamp: 'Today | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: 'Sports',
    },
    {
      id: '3',
      timestamp: 'Today | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: 'Sports',
    },
    {
      id: '4',
      timestamp: 'Today | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: 'Sports',
    },
    {
      id: '5',
      timestamp: 'Today | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: 'Sports',
    },
  ]);

  const handleBack = () => {
    navigation.goBack();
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

  const handleRemoveFavorite = useCallback((id: string) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleCardPress = useCallback((item: FavoriteItem) => {
    console.log('Card pressed:', item.id);
    // Navigate to poll details
  }, []);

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
            onBack={handleBack}
            onRefresh={handleRefresh}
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

