import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  RefreshControl,
  ListRenderItem,
  Platform,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BACK_GREY_ICON, STAR_FILLED_ICON } from '../../../../theme/constantImages';
import { styles } from './styles';

export interface FavoriteItem {
  id: string;
  timestamp: string;
  question: string;
  votes: number;
  comments: number;
  category: string;
  isFavorite: boolean;
  isLiked: boolean;
  options?: any[];
  creatorId?: string;
  friendName?: string;
  friendAvatar?: string;
  totalVotes?: number;
  hasVoted?: boolean;
  selectedOptionId?: string;
  likes?: number;
  shares?: number;
}

interface FavoritesViewProps {
  favorites: FavoriteItem[];
  isLoading: boolean;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  onBack: () => void;
  onRefresh: () => void;
  onLoadMore: () => void;
  onRemoveFavorite: (id: string) => void;
  onCardPress: (item: FavoriteItem) => void;
  renderListEmpty: () => React.ReactElement | null;
}

const FavoritesView: React.FC<FavoritesViewProps> = ({
  favorites,
  isLoading,
  isRefreshing,
  isLoadingMore,
  onBack,
  onRefresh,
  onLoadMore,
  onRemoveFavorite,
  onCardPress,
  renderListEmpty,
}) => {
  const renderFavoriteCard: ListRenderItem<FavoriteItem> = ({ item }) => {
    return (
      <View style={styles.cardWrapper}>
        {/* Timestamp - Outside the card */}
        <Text style={styles.timestamp}>{item.timestamp}</Text>

        {/* Card */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => onCardPress(item)}
          activeOpacity={0.8}
        >
          <View style={styles.cardContent}>
            {/* Question and Star */}
            <View style={styles.questionRow}>
              <Text style={styles.questionText} numberOfLines={3}>
                {item.question}
              </Text>
              <TouchableOpacity
                style={styles.starButton}
                onPress={(e) => {
                  e.stopPropagation();
                  onRemoveFavorite(item.id);
                }}
              >
                <Image source={STAR_FILLED_ICON} style={styles.starIcon} />
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.votesText}>{item.votes} <Text style={styles.lightText}>Votes</Text></Text>
              <Text style={styles.commentsText}>{item.comments} <Text style={styles.lightText}>Comments</Text></Text>
              <Text style={styles.sharesText}>{item.shares || 0} <Text style={styles.lightText}>Shares</Text></Text>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>{item.category}</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  const keyExtractor = (item: FavoriteItem) => item.id;

  const renderEmpty = () => {
    if (isLoading) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Loading...</Text>
        </View>
      );
    }

    if (favorites.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No favorites yet</Text>
          <Text style={styles.emptySubtext}>
            Start adding your favorite polls to see them here
          </Text>
        </View>
      );
    }

    return null;
  };

  const renderFooter = () => {
    if (!isLoadingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color="#ffffff" />
      </View>
    );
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
          <Text style={styles.headerTitle} allowFontScaling={false}>Favorite</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      <View style={styles.headerBorder} />

      {/* Content */}
      <FlatList
        data={favorites && Array.isArray(favorites) ? favorites : []}
        renderItem={renderFavoriteCard}
        keyExtractor={keyExtractor}
        contentContainerStyle={[
          styles.flatListContent,
          (!favorites || favorites.length === 0) && styles.flatListContentEmpty,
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
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
      />
    </>
  );
};

export default FavoritesView;
