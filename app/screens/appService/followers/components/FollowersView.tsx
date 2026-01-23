import React from 'react';
import { View, Text, TouchableOpacity, FlatList, Image, ListRenderItem } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { BACK_GREY_ICON } from '../../../../theme/constantImages';

export interface Follower {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  profilePic?: string;
  isFollowing: boolean;
  followsYou: boolean;
}

interface FollowersViewProps {
  title: string;
  countLabel: string;
  followerCount: number;
  followers: Follower[];
  refreshing: boolean;
  onBack: () => void;
  onRefresh: () => void;
  renderFollowerItem: ListRenderItem<Follower>;
}

const FollowersView: React.FC<FollowersViewProps> = ({
  title,
  countLabel,
  followerCount,
  followers,
  refreshing,
  onBack,
  onRefresh,
  renderFollowerItem,
}) => {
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
          <Text style={styles.headerTitle}>{title}</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Follower Count */}
      <View style={styles.countContainer}>
        <Text style={styles.countText}>{followerCount} {countLabel}</Text>
      </View>

      {/* Followers List */}
      <FlatList
        data={followers && Array.isArray(followers) ? followers : []}
        renderItem={renderFollowerItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContent,
          (!followers || followers.length === 0) && styles.emptyListContent,
        ]}
        showsVerticalScrollIndicator={false}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={() => (
          <View style={styles.emptyFollowersContainer}>
            <Text style={styles.emptyFollowersText}>No {title.toLowerCase()} found</Text>
          </View>
        )}
      />
    </View>
  );
};

export default FollowersView;

