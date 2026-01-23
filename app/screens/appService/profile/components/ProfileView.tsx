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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { MENU_ICON, FILTER_ICON } from '../../../../theme/constantImages';
import { styles } from './styles';

export interface PullItem {
  id: string;
  timestamp: string;
  question: string;
  votes: number;
  comments: number;
  category: string;
  isFavorite: boolean;
  isLiked?: boolean; // Added isLiked
}

export interface UserStats {
  pullsCreated: number;
  followers: string;
  votesReceived: string;
}

export interface UserProfile {
  username: string;
  fullName: string;
  avatar: string;
  profilePic?: string;
}

interface ProfileViewProps {
  userProfile: UserProfile;
  userStats: UserStats;
  userPulls: PullItem[];
  isLoading: boolean;
  isRefreshing: boolean;
  onMenuPress: () => void;
  onEditProfile: () => void;
  onShareProfile: () => void;
  onFilterPress: () => void;
  onFollowersPress: () => void;
  onRefresh: () => void;
  renderPullCard: ListRenderItem<PullItem>;
  renderHeader: () => React.ReactElement;
}

const ProfileView: React.FC<ProfileViewProps> = ({
  userProfile,
  userStats,
  userPulls,
  isLoading,
  isRefreshing,
  onMenuPress,
  onEditProfile,
  onShareProfile,
  onFilterPress,
  onFollowersPress,
  onRefresh,
  renderPullCard,
  renderHeader,
}) => {
  const insets = useSafeAreaInsets();
  const keyExtractor = (item: PullItem) => item.id;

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
        <View style={[styles.statusBarSpacer, { height: insets.top }]} />

        <View style={styles.header}>
          <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
            <Image source={MENU_ICON} style={styles.menuIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      <View style={styles.headerBorder} />

      {/* Content */}
      <FlatList
        data={userPulls && Array.isArray(userPulls) ? userPulls : []}
        renderItem={renderPullCard}
        keyExtractor={keyExtractor}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.flatListContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={isLoading && !isRefreshing ? styles.loadingContainer : styles.emptyContainer}>
            {isLoading && !isRefreshing ? (
              <ActivityIndicator size="large" color="#4CAF50" />
            ) : (
              <Text style={styles.emptyText}>No pulls created yet</Text>
            )}
          </View>
        )}
        // refreshControl={
        //   <RefreshControl
        //     refreshing={isRefreshing}
        //     onRefresh={onRefresh}
        //     tintColor="#ffffff"
        //     colors={['#ffffff']}
        //   />
        // }
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
      />
    </>
  );
};

export default ProfileView;
