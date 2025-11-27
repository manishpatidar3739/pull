import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar, TouchableOpacity, Image, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FindFriendsView, { User } from './components/FindFriendsView';
import { useNavigation } from '@react-navigation/native';
import { USER_AVATAR_ICON } from '../../../theme/constantImages';
import { styles as findFriendsStyles } from './components/styles';

const FindFriendsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState<'Pull' | 'User'>('User');
  const [searchQuery, setSearchQuery] = useState('');

  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: false,
    },
    {
      id: '2',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: false,
    },
    {
      id: '3',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: true,
    },
    {
      id: '4',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: true,
      hasGreenBorder: false,
    },
    {
      id: '5',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: true,
    },
    {
      id: '6',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: true,
      hasGreenBorder: false,
    },
    {
      id: '7',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: false,
    },
    {
      id: '8',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: true,
    },
    {
      id: '9',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: true,
      hasGreenBorder: false,
    },
    {
      id: '10',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: false,
    },
    {
      id: '11',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: false,
    },
  ]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleFollow = useCallback((userId: string) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === userId ? { ...user, isFollowing: !user.isFollowing } : user
      )
    );
  }, []);

  const handleMessage = useCallback((userId: string) => {
    console.log('Message user:', userId);
    // Navigate to message screen
  }, []);

  const handleUserPress = useCallback((userId: string) => {
    // @ts-ignore
    navigation.navigate('OtherUserPofile', { userId });
  }, [navigation]);

  // Render Functions
  const renderUserItem = useCallback(({ item }: { item: User }) => {
    return (
      <View style={findFriendsStyles.userItem}>
        <TouchableOpacity 
          style={findFriendsStyles.userInfo}
          onPress={() => handleUserPress(item.id)}
          activeOpacity={0.7}
        >
          <View style={[
            findFriendsStyles.avatarContainer,
            item.hasGreenBorder && findFriendsStyles.avatarContainerGreen
          ]}>
            <Image
              source={USER_AVATAR_ICON}
              style={findFriendsStyles.avatar}
              resizeMode="cover"
            />
          </View>
          <View style={findFriendsStyles.textContainer}>
            <Text style={findFriendsStyles.name}>{item.name}</Text>
            <Text style={findFriendsStyles.bio} numberOfLines={2}>{item.bio}</Text>
          </View>
        </TouchableOpacity>

        <View style={findFriendsStyles.buttonsContainer}>
          {item.isFollowing ? (
            <TouchableOpacity
              style={findFriendsStyles.messageButton}
              onPress={() => handleMessage(item.id)}
              activeOpacity={0.7}
            >
              <Text style={findFriendsStyles.messageButtonText}>Message</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={findFriendsStyles.followButton}
              onPress={() => handleFollow(item.id)}
              activeOpacity={0.7}
            >
              <Text style={findFriendsStyles.followButtonText}>Follow</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }, [handleFollow, handleMessage, handleUserPress]);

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
          <FindFriendsView
            activeTab={activeTab}
            onTabChange={setActiveTab}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onBack={handleBack}
            users={users}
            renderUserItem={renderUserItem}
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

export default FindFriendsScreen;

