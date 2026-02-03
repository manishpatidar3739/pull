import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, TouchableOpacity, Text, Image, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Sidebar from '../../../components/Sidebar';
import ExploreView from './components/ExploreView';
import { useAuth } from '../../../contexts/Auth';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { styles as exploreStyles } from './components/styles';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { UserContext } from '../../../utils/UserContext';
import { useContext } from 'react';

export interface Category {
  icon_url: any;
  id: string;
  title: string;
  pullCount: string;
  image: any;
}

const ExploreScreen = ({ navigation }: any) => {
  const { signOut } = useAuth();
  const { userData } = useContext(UserContext);
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch categories data - Replace with actual API call
  // Fetch categories data
  const fetchCategories = async () => {
    try {
      const accessToken = userData?.data?.tokens?.access;
      // We'll proceed even without token if public, or use token if available
      // But typically authenticated calls need it

      const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;

      const response = await apiCall('GET',
        (apiEndPoints as any).POLL_CATEGORIES,
        null,
        accessToken ? headers : null // If apiCall handles null headers gracefully
      );

      if (response && response.data) {
        // Map API response to Category interface
        // update mapping based on actual API response structure
        const mappedCategories: Category[] = (Array.isArray(response.data) ? response.data : response.data.categories || []).map((cat: any) => ({
          id: String(cat.id),
          title: cat.name || cat.title || 'Category',
          pullCount: `${cat.polls_count || cat.count || 0} Pulls`,
          image: cat.icon_url ? { uri: cat.icon_url } : null, // Removed default fallback image
        }));

        setCategories(mappedCategories);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load categories');
      console.error("Fetch Categories Error:", err);
      // Optional: showCustomAlertMessage('Error', 'Failed to load categories', 'danger');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  // Initial load
  React.useEffect(() => {
    fetchCategories();
  }, []);

  const handleMenuPress = () => {
    setSidebarVisible(true);
  };

  const handleCloseSidebar = () => {
    setSidebarVisible(false);
  };

  const handleLogout = async () => {
    try {
      setSidebarVisible(false);
      await signOut();
      // showCustomAlertMessage('Success', 'Logged out successfully', 'success');
    } catch (error: any) {
      showCustomAlertMessage('Error', error.message || 'Failed to logout', 'danger');
    }
  };

  const handleSearchPress = () => {
    console.log('Search pressed');
    // Add navigation to search screen here
    // navigation.navigate('Search');
  };

  const handleCategoryPress = (category: Category) => {
    console.log('Category pressed:', category.title);
    // Navigate to Explore Detail screen
    // @ts-ignore
    navigation.navigate('ExploreDetail', {
      categoryName: `${category.title} Pull`,
      participantCount: parseInt(category.pullCount.replace('K Pulls', '')) * 1000 || 50,
      categoryId: category.id,
    });
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchCategories();
  };

  const handleRetry = () => {
    setIsLoading(true);
    setError(null);
    fetchCategories();
  };

  // Render Functions
  const renderCategoryCard = ({ item, index }: { item: Category; index: number }) => {
    const isLeft = index % 2 === 0;
    console.log("item", item)
    return (
      <TouchableOpacity
        key={item.id}
        style={[
          styles.categoryCard,
          isLeft ? styles.categoryCardLeft : styles.categoryCardRight
        ]}
        onPress={() => handleCategoryPress(item)}
        activeOpacity={0.8}
      >
        {/* Category Icon Circle */}
        <View style={styles.categoryIconCircle}>
          {item.image ? (
            <Image
              source={item.image}
              style={styles.categoryIcon}
            />
          ) : (
            <Text style={styles.fallbackLetter}>
              {item.title ? item.title.charAt(0).toUpperCase() : '?'}
            </Text>
          )}
        </View>

        {/* Category Info */}
        <View style={styles.categoryInfo}>
          <Text style={styles.categoryTitle}>{item.title}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderListEmpty = () => {
    if (isLoading) {
      return (
        <View style={styles.emptyContainer}>
          <ActivityIndicator size="large" color="#84CC16" />
          <Text style={styles.emptyText}>Loading categories...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorTitle}>Oops! Something went wrong</Text>
          <Text style={styles.errorMessage}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View style={styles.emptyContainer}>
        {/* <Text style={styles.emptyIcon}>📂</Text> */}
        <Text style={styles.emptyTitle}>No Categories Found</Text>
        <Text style={styles.emptyMessage}>Check back later for new categories to explore</Text>
      </View>
    );
  };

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
          <ExploreView
            categories={categories}
            isLoading={isLoading}
            isRefreshing={isRefreshing}
            error={error}
            onMenuPress={handleMenuPress}
            onSearchPress={handleSearchPress}
            onRefresh={handleRefresh}
            renderCategoryCard={renderCategoryCard}
            renderListEmpty={renderListEmpty}
          />
        </View>
      </LinearGradient>

      {/* Sidebar */}
      <Sidebar
        visible={sidebarVisible}
        onClose={handleCloseSidebar}
        onLogout={handleLogout}
        currentTab="Explore"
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
  // Re-export styles from exploreStyles for render functions
  ...exploreStyles,
});

export default ExploreScreen;
