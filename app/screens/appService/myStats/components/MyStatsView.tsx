import React, { useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Platform,
  StatusBar,
  FlatList,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  BACK_WHITE_ICON,
  TOTAL_VOTE_ICON,
  PUBLIC_AGREEMENT_ICON,
  PUBLIC_DISAGREEMENT_ICON,
  TOTAL_SENDS_ICON,
  TOTAL_FAVORITES_ICON,
  TOTAL_COMMENTS_ICON,
} from '../../../../theme/constantImages';
import StatsInfoModal from './StatsInfoModal';
import { styles } from './styles';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TABS = ['voting', 'pull'] as const;

interface MyStatsViewProps {
  activeTab: 'voting' | 'pull';
  showInfoModal: boolean;
  isLoading: boolean;
  stats: any;
  onBack: () => void;
  onInfo: () => void;
  onTabChange: (tab: 'voting' | 'pull') => void;
  onCloseInfoModal: () => void;
}

const MyStatsView: React.FC<MyStatsViewProps> = ({
  activeTab,
  showInfoModal,
  isLoading,
  stats,
  onBack,
  onInfo,
  onTabChange,
  onCloseInfoModal,
}) => {
  const flatListRef = useRef<FlatList>(null);
  const isFirstRender = useRef(true);

  // Sync scroll position when activeTab changes
  useEffect(() => {
    const index = TABS.indexOf(activeTab);
    if (index !== -1) {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        // initialScrollIndex covers initial render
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

  // Helper to format numbers safely
  const formatValue = (value: number | undefined) => {
    return value !== undefined ? value.toLocaleString() : '0';
  };

  const renderSection = useCallback(({ item }: { item: typeof TABS[number] }) => {
    if (item === 'voting') {
      return (
        <View style={{ width: SCREEN_WIDTH }}>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.statsContainer}>
              <View style={styles.statCard}>
                <View style={[styles.iconCircle]}>
                  <Image source={TOTAL_VOTE_ICON} style={styles.statIcon} />
                </View>
                <Text style={styles.statNumber}>{formatValue(stats?.voting_stats?.total_votes_cast)}</Text>
                <Text style={styles.statLabel}>Total Votes Cast</Text>
              </View>

              <View style={styles.statCard}>
                <View style={[styles.iconCircle]}>
                  <Image source={PUBLIC_AGREEMENT_ICON} style={styles.statIcon} />
                </View>
                <Text style={styles.statNumber}>{formatValue(stats?.voting_stats?.public_agreement)}</Text>
                <Text style={styles.statLabel}>Public Agreement</Text>
              </View>

              <View style={styles.statCard}>
                <View style={[styles.iconCircle]}>
                  <Image source={PUBLIC_DISAGREEMENT_ICON} style={styles.statIcon} />
                </View>
                <Text style={styles.statNumber}>{formatValue(stats?.voting_stats?.public_disagreement)}</Text>
                <Text style={styles.statLabel}>Public Disagreement</Text>
              </View>
            </View>
          </ScrollView>
        </View>
      );
    } else {
      return (
        <View style={{ width: SCREEN_WIDTH }}>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.statsContainer}>
              <View style={styles.statCard}>
                <View style={[styles.iconCircle]}>
                  <Image source={TOTAL_SENDS_ICON} style={styles.statIcon} />
                </View>
                <Text style={styles.statNumber}>{formatValue(stats?.pull_stats?.total_sends)}</Text>
                <Text style={styles.statLabel}>Total Sends</Text>
              </View>

              <View style={styles.statCard}>
                <View style={[styles.iconCircle]}>
                  <Image source={TOTAL_FAVORITES_ICON} style={styles.statIcon} />
                </View>
                <Text style={styles.statNumber}>{formatValue(stats?.pull_stats?.total_favorites)}</Text>
                <Text style={styles.statLabel}>Total Favorite</Text>
              </View>

              <View style={styles.statCard}>
                <View style={[styles.iconCircle]}>
                  <Image source={TOTAL_COMMENTS_ICON} style={styles.statIcon} />
                </View>
                <Text style={styles.statNumber}>{formatValue(stats?.pull_stats?.total_comments_received)}</Text>
                <Text style={styles.statLabel}>Total Comments Received</Text>
              </View>
            </View>
          </ScrollView>
        </View>
      );
    }
  }, [stats]);

  return (
    <>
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
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Image source={BACK_WHITE_ICON} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Stats</Text>
          <TouchableOpacity style={styles.infoButton} onPress={onInfo}>
            <View style={styles.infoIconCircle}>
              <Text style={styles.infoIconText}>i</Text>
            </View>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabChange('voting')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'voting' && styles.tabTextActive
          ]}>
            My Voting Stats
          </Text>
          {activeTab === 'voting' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabChange('pull')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'pull' && styles.tabTextActive
          ]}>
            My Pull Stats
          </Text>
          {activeTab === 'pull' && <View style={styles.activeIndicator} />}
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

      {/* Stats Info Modal */}
      <StatsInfoModal
        visible={showInfoModal}
        onClose={onCloseInfoModal}
      />
    </>
  );
};

export default MyStatsView;


