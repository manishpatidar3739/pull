import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  SectionList,
  RefreshControl,
  ListRenderItem,
  SectionListRenderItem,
  Platform,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BACK_GREY_ICON, FILTER_ICON } from '../../../../theme/constantImages';
import { styles } from './styles.tsx';

export interface PullItem {
  id: string;
  timestamp: string;
  question: string;
  votes: number;
  comments: number;
  category: string;
  isFavorite: boolean;
  isLiked: boolean;
  options: any[];
  totalVotes: number;
  hasVoted: boolean;
  selectedOptionId?: string;
  creatorId?: string;
  friendName: string;
  friendAvatar?: string;
  isAnonymous?: boolean;
}

export interface PullSection {
  title: string;
  data: PullItem[];
}

interface PullOfTheDayViewProps {
  pullSections: PullSection[];
  isLoading: boolean;
  isRefreshing: boolean;
  onBack: () => void;
  onFilterPress: () => void;
  onRefresh: () => void;
  renderPullCard: SectionListRenderItem<PullItem, PullSection>;
  renderSectionHeader: (info: { section: PullSection }) => React.ReactElement;
  renderListEmpty: () => React.ReactElement | null;
  onLoadMore?: () => void;
  isLoadingMore?: boolean;
}

const PullOfTheDayView: React.FC<PullOfTheDayViewProps> = ({
  pullSections,
  isLoading,
  isRefreshing,
  onBack,
  onFilterPress,
  onRefresh,
  renderPullCard,
  renderSectionHeader,
  renderListEmpty,
  onLoadMore,
  isLoadingMore = false,
}) => {
  const keyExtractor = (item: PullItem) => item.id;

  const renderEmpty = () => {
    if (isLoading) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Loading...</Text>
        </View>
      );
    }

    if (pullSections.length === 0 || pullSections.every(section => section.data.length === 0)) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No pulls available</Text>
          <Text style={styles.emptySubtext}>
            Check back later for the pull of the day
          </Text>
        </View>
      );
    }

    return null;
  };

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
        <View style={styles.statusBarSpacer} />

        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Pull of the day</Text>
          <TouchableOpacity style={styles.filterButton}
          // onPress={onFilterPress}
          >
            {/* <Image source={FILTER_ICON} style={styles.filterIcon} /> */}
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <View style={styles.headerBorder} />

      {/* Content with SectionList */}
      <SectionList
        sections={pullSections}
        renderItem={renderPullCard}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={keyExtractor}
        contentContainerStyle={[
          styles.flatListContent,
          (pullSections.length === 0 || pullSections.every(s => s.data.length === 0)) && styles.flatListContentEmpty,
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor="#ffffff"
            colors={['#ffffff']}
          />
        }
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
        stickySectionHeadersEnabled={false}
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() => (
          isLoadingMore ? (
            <View style={{ paddingVertical: 20 }}>
              <ActivityIndicator size="small" color="#ffffff" />
            </View>
          ) : null
        )}
      />
    </>
  );
};

export default PullOfTheDayView;
