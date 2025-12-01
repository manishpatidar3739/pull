import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FollowersView, { Follower } from './components/FollowersView';
import RemoveFollowerModal from './components/RemoveFollowerModal';
import { useNavigation, useRoute } from '@react-navigation/native';
import { USER_AVATAR_ICON } from '../../../theme/constantImages';
import { styles as followerStyles } from './components/styles';

const FollowersScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const [followers, setFollowers] = useState<Follower[]>([
    {
      id: '1',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      followsYou: true,
    },
    {
      id: '2',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      followsYou: true,
    },
    {
      id: '3',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: true,
      followsYou: true,
    },
    {
      id: '4',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      followsYou: true,
    },
    {
      id: '5',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: true,
      followsYou: true,
    },
    {
      id: '6',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: true,
      followsYou: true,
    },
    {
      id: '7',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      followsYou: true,
    },
    {
      id: '8',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      followsYou: true,
    },
    {
      id: '9',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      followsYou: true,
    },
    {
      id: '10',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      followsYou: true,
    },
  ]);

  const [refreshing, setRefreshing] = useState(false);
  const [removeModalVisible, setRemoveModalVisible] = useState(false);
  const [selectedFollower, setSelectedFollower] = useState<Follower | null>(null);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleFollowBack = useCallback((followerId: string) => {
    setFollowers((prev) => {
      if (!prev || !Array.isArray(prev)) return [];
      return prev.map((follower) =>
        follower.id === followerId
          ? { ...follower, isFollowing: !follower.isFollowing }
          : follower
      );
    });
  }, []);

  const handleMessage = useCallback((followerId: string) => {
    // Navigate to message screen or open chat
    console.log('Message follower:', followerId);
  }, []);

  const handleRemove = useCallback((followerId: string) => {
    if (!followers || !Array.isArray(followers)) return;
    const follower = followers.find((f) => f.id === followerId);
    if (follower) {
      setSelectedFollower(follower);
      setRemoveModalVisible(true);
    }
  }, [followers]);

  const handleConfirmRemove = useCallback(() => {
    if (selectedFollower) {
      setFollowers((prev) => {
        if (!prev || !Array.isArray(prev)) return [];
        return prev.filter((follower) => follower.id !== selectedFollower.id);
      });
      setSelectedFollower(null);
    }
  }, [selectedFollower]);

  const handleCloseRemoveModal = useCallback(() => {
    setRemoveModalVisible(false);
    setSelectedFollower(null);
  }, []);

  const handleUserPress = useCallback((followerId: string) => {
    // Navigate to other user profile
    // @ts-ignore
    navigation.navigate('OtherUserPofile', { userId: followerId });
  }, [navigation]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(() => resolve(undefined), 1000));
    setRefreshing(false);
  }, []);

  // Render Functions
  const renderFollowerItem = useCallback(({ item }: { item: Follower }) => {
    const showFollowBack = item.followsYou && !item.isFollowing;
    const showMessage = item.isFollowing;

    return (
      <View style={followerStyles.followerItem}>
        <TouchableOpacity 
          style={followerStyles.followerInfo}
          onPress={() => handleUserPress(item.id)}
          activeOpacity={0.7}
        >
          <View style={followerStyles.avatarContainer}>
            <Image
              source={USER_AVATAR_ICON}
              style={followerStyles.avatar}
              resizeMode="cover"
            />
          </View>
          <View style={followerStyles.textContainer}>
            <Text style={followerStyles.name}>{item.name}</Text>
            <Text style={followerStyles.bio} numberOfLines={2}>{item.bio}</Text>
          </View>
        </TouchableOpacity>

        <View style={followerStyles.buttonsContainer}>
          {showFollowBack && (
            <TouchableOpacity
              style={followerStyles.followBackButton}
              onPress={() => handleFollowBack(item.id)}
              activeOpacity={0.7}
            >
              <Text style={followerStyles.followBackButtonText}>Follow Back</Text>
            </TouchableOpacity>
          )}

          {showMessage && (
            <TouchableOpacity
              style={followerStyles.messageButton}
              onPress={() => handleMessage(item.id)}
              activeOpacity={0.7}
            >
              <Text style={followerStyles.messageButtonText}>Message</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={followerStyles.removeButton}
            onPress={() => handleRemove(item.id)}
            activeOpacity={0.7}
          >
            <Text style={followerStyles.removeButtonText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }, [handleFollowBack, handleMessage, handleRemove, handleUserPress]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.safeArea}>
          <FollowersView
            followerCount={12}
            followers={followers}
            refreshing={refreshing}
            onBack={handleBack}
            onRefresh={handleRefresh}
            renderFollowerItem={renderFollowerItem}
          />
        </View>
      </LinearGradient>

      {/* Remove Follower Modal */}
      <RemoveFollowerModal
        visible={removeModalVisible}
        onClose={handleCloseRemoveModal}
        onConfirm={handleConfirmRemove}
        follower={selectedFollower}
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
});

export default FollowersScreen;

