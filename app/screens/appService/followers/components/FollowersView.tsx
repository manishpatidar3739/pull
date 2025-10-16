import React from 'react';
import { View, Text, TouchableOpacity, FlatList, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { BACK_GREY_ICON, USER_AVATAR_ICON } from '../../../../theme/constantImages';

interface Follower {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  isFollowing: boolean;
  followsYou: boolean;
}

interface FollowersViewProps {
  followerCount: number;
  followers: Follower[];
  refreshing: boolean;
  onBack: () => void;
  onFollowBack: (followerId: string) => void;
  onMessage: (followerId: string) => void;
  onRemove: (followerId: string) => void;
  onRefresh: () => void;
  onUserPress: (followerId: string) => void;
}

const FollowersView: React.FC<FollowersViewProps> = ({
  followerCount,
  followers,
  refreshing,
  onBack,
  onFollowBack,
  onMessage,
  onRemove,
  onRefresh,
  onUserPress,
}) => {
  const renderFollowerItem = ({ item }: { item: Follower }) => {
    const showFollowBack = item.followsYou && !item.isFollowing;
    const showMessage = item.isFollowing;

    return (
      <View style={styles.followerItem}>
        <TouchableOpacity 
          style={styles.followerInfo}
          onPress={() => onUserPress(item.id)}
          activeOpacity={0.7}
        >
          <View style={styles.avatarContainer}>
            <Image
              source={USER_AVATAR_ICON}
              style={styles.avatar}
              resizeMode="cover"
            />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.bio} numberOfLines={2}>{item.bio}</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.buttonsContainer}>
          {showFollowBack && (
            <TouchableOpacity
              style={styles.followBackButton}
              onPress={() => onFollowBack(item.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.followBackButtonText}>Follow Back</Text>
            </TouchableOpacity>
          )}

          {showMessage && (
            <TouchableOpacity
              style={styles.messageButton}
              onPress={() => onMessage(item.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.messageButtonText}>Message</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.removeButton}
            onPress={() => onRemove(item.id)}
            activeOpacity={0.7}
          >
            <Text style={styles.removeButtonText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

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
          <Text style={styles.headerTitle}>Followers</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Follower Count */}
      <View style={styles.countContainer}>
        <Text style={styles.countText}>{followerCount} Followers</Text>
      </View>

      {/* Followers List */}
      <FlatList
        data={followers}
        renderItem={renderFollowerItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshing={refreshing}
        onRefresh={onRefresh}
      />
    </View>
  );
};

export default FollowersView;

