import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FollowersView from './components/FollowersView';
import { useNavigation, useRoute } from '@react-navigation/native';

interface Follower {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  isFollowing: boolean;
  followsYou: boolean;
}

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

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleFollowBack = useCallback((followerId: string) => {
    setFollowers((prev) =>
      prev.map((follower) =>
        follower.id === followerId
          ? { ...follower, isFollowing: !follower.isFollowing }
          : follower
      )
    );
  }, []);

  const handleMessage = useCallback((followerId: string) => {
    // Navigate to message screen or open chat
    console.log('Message follower:', followerId);
  }, []);

  const handleRemove = useCallback((followerId: string) => {
    setFollowers((prev) => prev.filter((follower) => follower.id !== followerId));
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
            onFollowBack={handleFollowBack}
            onMessage={handleMessage}
            onRemove={handleRemove}
            onRefresh={handleRefresh}
            onUserPress={handleUserPress}
          />
        </View>
      </LinearGradient>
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

