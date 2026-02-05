import React from 'react';
import { View, Text, TouchableOpacity, Image, Platform, StatusBar, FlatList, RefreshControl, ListRenderItem, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { BACK_GREY_ICON, SEARCH_ICON } from '../../../../theme/constantImages';
import { PullItem } from '../index';

interface ExploreDetailViewProps {
  categoryName: string;
  pulls: PullItem[];
  isLoading: boolean;
  isRefreshing: boolean;
  onBack: () => void;
  onRefresh: () => void;
  onSearchPress: () => void;
  renderPullCard: ListRenderItem<PullItem>;
}

const ExploreDetailView: React.FC<ExploreDetailViewProps> = ({
  categoryName,
  pulls,
  isLoading,
  isRefreshing,
  onBack,
  onRefresh,
  onSearchPress,
  renderPullCard,
}) => {
  const keyExtractor = (item: PullItem) => item.id;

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
          <Text style={styles.headerTitle}>{categoryName}</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onSearchPress}
          >
            <Image source={SEARCH_ICON} style={styles.backIcon} />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Content */}
      <FlatList
        data={pulls && Array.isArray(pulls) ? pulls : []}
        renderItem={renderPullCard}
        keyExtractor={keyExtractor}
        contentContainerStyle={[
          styles.flatListContent,
          (!pulls || pulls.length === 0) && styles.emptyListContent,
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            {isLoading ? (
              <ActivityIndicator size="large" color="#84CC16" />
            ) : (
              <Text style={styles.emptyText}>No pulls found in this category</Text>
            )}
          </View>
        )}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor="#ffffff"
            colors={['#ffffff']}
          />
        }
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
      />
    </View>
  );
};

export default ExploreDetailView;
