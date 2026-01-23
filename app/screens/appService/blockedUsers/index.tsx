import React, { useState, useCallback, useContext, useEffect } from 'react';
import { View, StyleSheet, StatusBar, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import BlockedUsersView, { BlockedUser } from './components/BlockedUsersView';
import { useNavigation } from '@react-navigation/native';
import { styles as blockedUserStyles } from './components/styles';
import { UserContext } from '../../../utils/UserContext';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

const BlockedUsersListingScreen = () => {
  console.log('--- BlockedUsersListingScreen Rendering ---');
  const navigation = useNavigation();
  const { userData }: any = useContext(UserContext);

  const [blockedUsers, setBlockedUsers] = useState<BlockedUser[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchBlockedUsers = useCallback(async () => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('GET', (apiEndPoints as any).BLOCKED_USERS_LIST, null, headers);

      if (response?.status === 200) {
        const data = Array.isArray(response.data) ? response.data : (response.data?.blocked_users || []);
        const mappedUsers: BlockedUser[] = data.map((user: any) => {
          const fullName = user.full_name || `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username || 'User';
          const initials = fullName
            .split(' ')
            .filter((p: string) => p.length > 0)
            .slice(0, 2)
            .map((p: string) => p[0]?.toUpperCase())
            .join('') || 'U';

          return {
            id: String(user.id),
            name: fullName,
            bio: user.bio || `@${user.email}`,
            profilePic: user.profile_pic ? `https://api.pullapp.net${user.profile_pic}` : undefined,
            initials: initials,
          };
        });
        setBlockedUsers(mappedUsers);
      }
    } catch (error) {
      console.error('Fetch blocked users error:', error);
    }
  }, [userData]);

  useEffect(() => {
    fetchBlockedUsers();
  }, [fetchBlockedUsers]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleUnblock = useCallback(async (userId: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('DELETE', (apiEndPoints as any).USER_UNBLOCK(userId), null, headers);

      if (response?.status === 200 || response?.status === 204 || response?.status === 201) {
        setBlockedUsers((prev) => prev.filter((user) => user.id !== userId));
        // showCustomAlertMessage('Success', 'User unblocked successfully', 'success');
      } else {
        showCustomAlertMessage('Error', 'Failed to unblock user', 'danger');
      }
    } catch (error: any) {
      console.error('Unblock error:', error);
      showCustomAlertMessage('Error', error.message || 'An error occurred', 'danger');
    }
  }, [userData]);

  const handleUserPress = useCallback((userId: string) => {
    // @ts-ignore
    navigation.navigate('OtherUserProfile', { userId });
  }, [navigation]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchBlockedUsers();
    setRefreshing(false);
  }, [fetchBlockedUsers]);

  const renderBlockedUserItem = useCallback(({ item }: { item: BlockedUser }) => {
    return (
      <View style={blockedUserStyles.blockedUserItem}>
        <TouchableOpacity
          style={blockedUserStyles.blockedUserInfo}
          onPress={() => handleUserPress(item.id)}
          activeOpacity={0.7}
        >
          <View style={blockedUserStyles.avatarContainer}>
            {item.profilePic ? (
              <Image
                source={{ uri: item.profilePic }}
                style={blockedUserStyles.avatar}
                resizeMode="cover"
              />
            ) : (
              <View style={[blockedUserStyles.avatar, { backgroundColor: '#3a4a5c', justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold' }}>{item.initials}</Text>
              </View>
            )}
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

export default BlockedUsersListingScreen;
