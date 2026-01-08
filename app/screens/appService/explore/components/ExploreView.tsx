import React from 'react';
import { View, Text, TouchableOpacity, Image, Platform, StatusBar, FlatList, RefreshControl, ListRenderItem } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { MENU_ICON, SEARCH_ICON } from '../../../../theme/constantImages';
import { styles } from './styles';
import { Category } from '../index';

interface ExploreViewProps {
  categories: Category[];
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  onMenuPress: () => void;
  onSearchPress: () => void;
  onRefresh: () => void;
  renderCategoryCard: ListRenderItem<Category>;
  renderListEmpty: () => React.ReactElement;
}

const ExploreView: React.FC<ExploreViewProps> = ({
  categories,
  isLoading,
  isRefreshing,
  error,
  onMenuPress,
  onSearchPress,
  onRefresh,
  renderCategoryCard,
  renderListEmpty
}) => {
  const keyExtractor = (item: Category) => item.id;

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
          <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
            <Image source={MENU_ICON} style={styles.menuIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Explore</Text>
          <TouchableOpacity style={styles.searchButton} onPress={onSearchPress}>
            <Image source={SEARCH_ICON} style={styles.searchIcon} />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Content */}
      <FlatList
        data={[]}
        // data={categories && Array.isArray(categories) ? categories : []}
        renderItem={renderCategoryCard}
        keyExtractor={keyExtractor}
        numColumns={2}
        contentContainerStyle={[
          styles.flatListContent,
          (!categories || categories.length === 0) && styles.flatListContentEmpty
        ]}
        columnWrapperStyle={(categories && categories.length > 0) ? styles.columnWrapper : undefined}
        showsVerticalScrollIndicator={false}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
        ListEmptyComponent={renderListEmpty()}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor="#84CC16"
            colors={['#84CC16', '#2BA4BA', '#0B8DE9']}
            progressBackgroundColor="#1e2936"
          />
        }
      />
    </>
  );
};

export default ExploreView;

