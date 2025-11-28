import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import BlockedUsersView, { BlockedUser } from './components/BlockedUsersView';
import { useNavigation } from '@react-navigation/native';
import { USER_AVATAR_ICON } from '../../../theme/constantImages';
import { styles as blockedUserStyles } from './components/styles';

const BlockedUsersScreen: React.FC = () => {
  const navigation = useNavigation();

  const [blockedUsers, setBlockedUsers] = useState<BlockedUser[]>([
    {
      id: '1',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'entertainment',
    },
    {
      id: '2',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'entertainment',
    },
    {
      id: '3',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'entertainment',
    },
    {
      id: '4',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'entertainment',
    },
    {
      id: '5',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'entertainment',
    },
    {
      id: '6',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'entertainment',
    },
    {
      id: '7',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'entertainment',
    },
    {
      id: '8',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'entertainment',
    },
  ]);

  const [refreshing, setRefreshing] = useState(false);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleUnblock = useCallback((userId: string) => {
    setBlockedUsers((prev) => prev.filter((user) => user.id !== userId));
  }, []);

  const handleUserPress = useCallback((userId: string) => {
    // Navigate to other user profile
    // @ts-ignore
    navigation.navigate('OtherUserPofile', { userId });
  }, [navigation]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(() => resolve(undefined), 1000));
    setRefreshing(false);
  }, []);

  // Render Functions
  const renderBlockedUserItem = useCallback(({ item }: { item: BlockedUser }) => {
    return (
      <View style={blockedUserStyles.blockedUserItem}>
        <TouchableOpacity 
          style={blockedUserStyles.blockedUserInfo}
          onPress={() => handleUserPress(item.id)}
          activeOpacity={0.7}
        >
          <View style={blockedUserStyles.avatarContainer}>
            <Image
              source={USER_AVATAR_ICON}
              style={blockedUserStyles.avatar}
              resizeMode="cover"
            />
          </View>
          <View style={blockedUserStyles.textContainer}>
            <Text style={blockedUserStyles.name}>{item.name}</Text>
            <Text style={blockedUserStyles.bio} numberOfLines={2}>{item.bio}</Text>
          </View>
        </TouchableOpacity>

        <View style={blockedUserStyles.buttonsContainer}>
          <TouchableOpacity
            style={blockedUserStyles.unblockButton}
            onPress={() => handleUnblock(item.id)}
            activeOpacity={0.7}
          >
            <Text style={blockedUserStyles.unblockButtonText}>Unblock</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }, [handleUnblock, handleUserPress]);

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
          <BlockedUsersView
            blockedUserCount={blockedUsers.length}
            blockedUsers={blockedUsers}
            refreshing={refreshing}
            onBack={handleBack}
            onRefresh={handleRefresh}
            renderBlockedUserItem={renderBlockedUserItem}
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

export default BlockedUsersScreen;

