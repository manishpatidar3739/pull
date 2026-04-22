import React, { useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  TextInput,
  ListRenderItem,
  Platform,
  StatusBar,
  RefreshControl,
  ActivityIndicator,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { styles as exploreDetailStyles } from '../../exploreDetail/components/styles';
import { BACK_GREY_ICON, SEARCH_ICON, TRENDING_ICON, ACCOUNT_ICON, CHART_ICON, SEARCH_FRNDS_ICON } from '../../../../theme/constantImages';
import { PullItem } from '../index';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TABS = ['Pull', 'User'] as const;

export interface User {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  isFollowing: boolean;
  followsYou: boolean;
  hasGreenBorder: boolean;
}

interface FindFriendsViewProps {
  activeTab: 'Pull' | 'User';
  onTabChange: (tab: 'Pull' | 'User') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onClearSearch: () => void;
  onBack: () => void;
  onSwipeBackToFeed?: () => void;
  users: User[];
  renderUserItem: ListRenderItem<User>;
  pulls: PullItem[];
  renderPullCard: ListRenderItem<PullItem>;
  isLoading: boolean;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  onRefresh: () => void;
  onLoadMore: () => void;
}

const FindFriendsView: React.FC<FindFriendsViewProps> = ({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  onClearSearch,
  onBack,
  onSwipeBackToFeed,
  users,
  renderUserItem,
  pulls,
  renderPullCard,
  isLoading,
  isRefreshing,
  isLoadingMore,
  onRefresh,
  onLoadMore,
}) => {
  const flatListRef = useRef<FlatList>(null);
  const isFirstRender = useRef(true);
  const isNavigating = useRef(false);

  // Sync scroll position when activeTab changes
  useEffect(() => {
    const index = TABS.indexOf(activeTab);
    if (index !== -1) {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }
      flatListRef.current?.scrollToIndex({ index, animated: true });
    }
  }, [activeTab]);

  const handleMomentumScrollEnd = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SCREEN_WIDTH);

    if (index >= 0 && index < TABS.length) {
      const newTab = TABS[index];
      if (newTab !== activeTab) {
        onTabChange(newTab);
      }
    }
  }, [activeTab, onTabChange]);

  const handleScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (activeTab === 'Pull' && onSwipeBackToFeed && !isNavigating.current) {
      const offsetX = event.nativeEvent.contentOffset.x;
      const threshold = -50;

      if (offsetX < threshold) {
        isNavigating.current = true;
        onSwipeBackToFeed();
        // Reset navigation flag after a delay
        setTimeout(() => {
          isNavigating.current = false;
        }, 1000);
      }
    }
  }, [activeTab, onSwipeBackToFeed]);

  const keyExtractor = (item: User) => item.id;
  const pullKeyExtractor = (item: PullItem) => item.id;

  const isSearching = searchQuery.trim().length > 0;
  const safeUsers = Array.isArray(users) ? users : [];
  const safePulls = Array.isArray(pulls) ? pulls : [];
  const hasNoUsers = safeUsers.length === 0;
  const hasNoPulls = safePulls.length === 0;

  const renderEmptyState = () => {
    if (isLoading) {
      return (
        <View style={styles.emptyStateContainer}>
          <ActivityIndicator size="small" color="#84CC16" />
        </View>
      );
    }
    let message;
    if (isSearching) {
      // When searching and no results found
      message = 'There is not any data';
    } else {
      // When not searching and list is empty
      message = activeTab === 'Pull'
        ? 'There is not pull yet'
        : 'There is not user yet';
    }
    return (
      <View style={styles.emptyStateContainer}>
        <Text style={styles.emptyStateText}>{message}</Text>
      </View>
    );
  };

  const renderFooter = () => {
    if (!isLoadingMore || safePulls.length === 0) return null;
    return (
      <View style={{ paddingVertical: 20 }}>
        <ActivityIndicator size="small" color="#84CC16" />
      </View>
    );
  };

  const renderSection = useCallback(({ item }: { item: typeof TABS[number] }) => {
    if (item === 'User') {
      return (
        <View style={{ width: SCREEN_WIDTH }}>
          <FlatList
            data={safeUsers}
            renderItem={renderUserItem}
            keyExtractor={keyExtractor}
            contentContainerStyle={[
              styles.listContent,
              hasNoUsers && styles.emptyListContent
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            ListHeaderComponent={
              <View style={styles.trendingHeader}>
                {isSearching ? (
                  <>
                    <Image source={SEARCH_FRNDS_ICON} style={styles.resultIcon} />
                    <Text style={styles.trendingText}>Users</Text>
                  </>
                ) : (
                  <>
                    <Image source={TRENDING_ICON} style={styles.trendingIcon} />
                    <Text style={styles.trendingText}>Trending Users</Text>
                  </>
                )}
              </View>
            }
            ListEmptyComponent={renderEmptyState}
            nestedScrollEnabled={true}
          />
        </View>
      );
    } else {
      return (
        <View style={{ width: SCREEN_WIDTH }}>
          <FlatList
            data={safePulls}
            renderItem={renderPullCard}
            keyExtractor={pullKeyExtractor}
            contentContainerStyle={[
              hasNoPulls && styles.emptyListContent
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            ListHeaderComponent={
              <View style={styles.trendingHeader}>
                {isSearching ? (
                  <>
                    <Image source={CHART_ICON} style={styles.resultIcon} />
                    <Text style={styles.trendingText}>Result</Text>
                  </>
                ) : (
                  <>
                    <Image source={TRENDING_ICON} style={styles.trendingIcon} />
                    <Text style={styles.trendingText}>Trending Pulls</Text>
                  </>
                )}
              </View>
            }
            ListEmptyComponent={renderEmptyState}
            ListFooterComponent={renderFooter}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={onRefresh}
                tintColor="#84CC16"
              />
            }
            onEndReached={onLoadMore}
            onEndReachedThreshold={0.5}
            nestedScrollEnabled={true}
          />
        </View>
      );
    }
  }, [safeUsers, safePulls, isSearching, isLoading, isRefreshing, isLoadingMore, onRefresh, onLoadMore]);

  return (
    <View style={styles.container}>
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#0E2A42', '#0E1928', '#0E1015']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        locations={[0, 0.5, 1]}
        style={styles.headerGradient}
      >
        {/* Status Bar Spacer */}
        <View style={styles.statusBarSpacer} />

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>

          {/* Search Bar */}
          <View style={styles.searchBar}>
            <Image source={SEARCH_ICON} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search.."
              placeholderTextColor="#9ca3af"
              value={searchQuery}
              onChangeText={onSearchChange}
            />
            {isSearching && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={onClearSearch}
                activeOpacity={0.7}
              >
                <View style={styles.clearButtonCircle}>
                  <Text style={styles.clearButtonText}>✕</Text>
                </View>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, { borderBottomWidth: activeTab === 'Pull' ? 1 : 0, borderColor: '#22c55e' }]}
          onPress={() => onTabChange('Pull')}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'Pull' && styles.tabTextActive
          ]}>
            Pull
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, { borderBottomWidth: activeTab === 'User' ? 1 : 0, borderColor: '#22c55e' }]}
          onPress={() => onTabChange('User')}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'User' && styles.tabTextActive
          ]}>
            User
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tab Border */}
      <View style={styles.tabBorder} />

      {/* Content */}
      <FlatList
        ref={flatListRef}
        data={TABS}
        renderItem={renderSection}
        keyExtractor={(item) => item}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        initialScrollIndex={TABS.indexOf(activeTab)}
        getItemLayout={(_, index) => ({
          length: SCREEN_WIDTH,
          offset: SCREEN_WIDTH * index,
          index,
        })}
        onScrollToIndexFailed={(info) => {
          console.log('Scroll to index failed:', info);
          flatListRef.current?.scrollToOffset({ offset: info.averageItemLength * info.index, animated: false });
        }}
        removeClippedSubviews={Platform.OS === 'android'}
      />
    </View>
  );
};

export default FindFriendsView;


