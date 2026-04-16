import React, { useState, useCallback, useContext, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, StyleSheet, StatusBar, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FollowersView, { Follower } from './components/FollowersView';
import RemoveFollowerModal from './components/RemoveFollowerModal';
import { useNavigation, useRoute } from '@react-navigation/native';
import { USER_AVATAR_ICON } from '../../../theme/constantImages';
import { styles as followerStyles } from './components/styles';
import { UserContext } from '../../../utils/UserContext';
import apiEndPoints from '../../../utils/apiEndPoints';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { apiCall } from '../../../utils/httpClient';

const FollowersScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const { userData }: any = useContext(UserContext);

  const userId = route?.params?.userId || userData?.data?.user?.id;
  const type = route?.params?.type || 'followers'; // 'followers' or 'following'

  const [followers, setFollowers] = useState<Follower[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [removeModalVisible, setRemoveModalVisible] = useState(false);
  const [selectedFollower, setSelectedFollower] = useState<Follower | null>(null);

  const fetchFollowers = useCallback(async (showInitialLoader = false) => {
    if (!userData?.data?.tokens?.access || !userId) return;

    if (showInitialLoader) {
      setIsLoading(true);
    } else {
      setRefreshing(true);
    }

    try {
      const headers = {
        Authorization: `Bearer ${userData.data.tokens.access}`,
      };

      const endpoint = type === 'following'
        ? (apiEndPoints as any).USER_FOLLOWING(userId)
        : (apiEndPoints as any).USER_FOLLOWERS(userId);

      const response = await apiCall('GET', endpoint, null, headers);

      if (response?.status === 200) {
        const responseBody = response.data;
        // Check if data is nested inside responseBody.data (Backend often wraps in 'data')
        const data = responseBody.data && typeof responseBody.data === 'object' && !Array.isArray(responseBody) ? responseBody.data : responseBody;
        const usersList = Array.isArray(data) ? data : (data.users || []);

        console.log("---usersList----", usersList)
        const mappedFollowers: Follower[] = usersList.map((item: any) => {
          const user = item;
          const profile = user.profile || {};

          // Use first_name and last_name if available, otherwise display_name or username
          const firstName = user.first_name || '';
          const lastName = user.last_name || '';
          const fullName = profile.full_name || (firstName ? `${firstName} ${lastName}`.trim() : '') || profile.display_name || user.username || 'User';

          const initials = fullName
            .split(' ')
            .filter((p: string) => p.length > 0)
            .slice(0, 2)
            .map((p: string) => p[0]?.toUpperCase())
            .join('') || 'U';

          return {
            id: String(user.id),
            name: fullName,
            bio: profile.bio || 'No bio available',
            avatar: initials,
            profilePic: profile.profile_pic ? `https://api.pullapp.net${profile.profile_pic}` : undefined,
            isFollowing: user.i_follow || false,
            followsYou: user.they_follow || false,
          };
        });
        setFollowers(mappedFollowers);
        setTotalCount(data.count || mappedFollowers.length);
      }
    } catch (error: any) {
      console.error('Fetch followers error:', error);
      if (error?.status === 403) {
        showCustomAlertMessage('Access Denied', error.message || 'You do not have permission to view this list.', 'danger');
        navigation.goBack();
      }
      // showCustomAlertMessage('Error', 'Failed to fetch followers', 'danger');
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  }, [userData, userId, type]);

  useEffect(() => {
    // Initial fetch
    fetchFollowers(true);

    // Refresh on focus
    const unsubscribe = navigation.addListener('focus', () => {
      fetchFollowers(false);
    });

    return unsubscribe;
  }, [navigation, fetchFollowers]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleFollowBack = useCallback(async (followerId: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const follower = followers.find(f => f.id === followerId);
      const action = follower?.isFollowing ? 'unfollow' : 'follow';

      const response = await apiCall('POST', (apiEndPoints as any).FOLLOW_TOGGLE, {
        target_user_id: followerId,
        action: action
      }, headers);

      if (response?.status === 200 || response?.status === 201) {
        setFollowers((prev) =>
          prev.map((f) =>
            f.id === followerId ? { ...f, isFollowing: !f.isFollowing } : f
          )
        );
        // Update total count if we are viewing 'following' list
        if (type === 'following') {
          setTotalCount((prev) => Math.max(0, prev + (action === 'unfollow' ? -1 : 1)));
        }
      }
    } catch (error) {
      console.error('Follow toggle error:', error);
    }
  }, [userData, followers]);

  const handleMessage = useCallback(async (followerId: string) => {
    const follower = followers.find(f => f.id === followerId);
    if (!follower || !userData?.data?.tokens?.access) return;

    try {
      setIsLoading(true);
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('PUT', apiEndPoints.DIRECT_CHAT_CREATE(followerId), null, headers);

      if (response?.status === 200 || response?.status === 201) {
        const chatRoom = response.data?.data || response.data;
        const extractedRoomId = chatRoom.id || chatRoom.room_id || chatRoom.room?.id;

        // @ts-ignore
        navigation.navigate('Chat', {
          contactName: follower.name,
          contactStatus: follower.bio,
          contactAvatar: follower.profilePic || null,
          roomId: extractedRoomId,
          contactId: followerId,
          isGroupChat: false,
          type: 'direct',
        });
      } else {
        showCustomAlertMessage('Error', 'Failed to initiate chat', 'danger');
      }
    } catch (error) {
      console.error('Initiate chat error:', error);
      showCustomAlertMessage('Error', 'Something went wrong while starting chat', 'danger');
    } finally {
      setIsLoading(false);
    }
  }, [navigation, userData, followers]);

  const handleRemove = useCallback((followerId: string) => {
    if (!followers || !Array.isArray(followers)) return;
    const follower = followers.find((f) => f.id === followerId);
    if (follower) {
      setSelectedFollower(follower);
      setRemoveModalVisible(true);
    }
  }, [followers]);

  const handleConfirmRemove = useCallback(async () => {
    if (selectedFollower && userData?.data?.tokens?.access) {
      try {
        const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
        // Assuming there's a remove follower endpoint or using unfollow
        const response = await apiCall('POST', (apiEndPoints as any).FOLLOW_TOGGLE, {
          target_user_id: selectedFollower.id,
          action: 'unfollow'
        }, headers);

        if (response?.status === 200 || response?.status === 201) {
          setFollowers((prev) =>
            prev.map((f) =>
              f.id === selectedFollower.id ? { ...f, isFollowing: false } : f
            )
          );
          setSelectedFollower(null);
          setRemoveModalVisible(false);
        }
      } catch (error) {
        console.error('Remove follower error:', error);
      }
    }
  }, [selectedFollower, userData]);

  const handleCloseRemoveModal = useCallback(() => {
    setRemoveModalVisible(false);
    setSelectedFollower(null);
  }, []);

  const handleUserPress = useCallback((followerId: string) => {
    const isCurrentUser = followerId === String(userData?.data?.user?.id);
    if (isCurrentUser) {
      // @ts-ignore
      navigation.navigate('MainTabs', { screen: 'Profile' });
    } else {
      // @ts-ignore
      navigation.navigate('OtherUserProfile', { userId: followerId });
    }
  }, [navigation, userData]);

  const handleRefresh = useCallback(() => {
    fetchFollowers(false);
  }, [fetchFollowers]);

  // Render Functions
  const renderFollowerItem = useCallback(({ item }: { item: Follower }) => {
    const isCurrentUser = item.id === String(userData?.data?.user?.id);

    return (
      <View style={followerStyles.followerItem}>
        <TouchableOpacity
          style={followerStyles.followerInfo}
          onPress={() => handleUserPress(item.id)}
          activeOpacity={0.7}
        >
          <View style={followerStyles.avatarContainer}>
            {item.profilePic ? (
              <Image
                source={{ uri: item.profilePic }}
                style={followerStyles.avatar}
                resizeMode="cover"
              />
            ) : (
              <View style={[followerStyles.avatar, { justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={{ color: '#ffffff', fontSize: 16 }}>{item.avatar}</Text>
              </View>
            )}
          </View>
          <View style={followerStyles.textContainer}>
            <Text style={followerStyles.name}>{item.name}</Text>
            <Text style={followerStyles.bio} numberOfLines={2}>{item.bio}</Text>
          </View>
        </TouchableOpacity>

        {!isCurrentUser && (
          <View style={followerStyles.buttonsContainer}>
            {item.isFollowing ? (
              <>
                <TouchableOpacity
                  style={followerStyles.messageButton}
                  onPress={() => handleMessage(item.id)}
                  activeOpacity={0.7}
                >
                  <Text style={followerStyles.messageButtonText}>Message</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={followerStyles.removeButton}
                  onPress={() => handleRemove(item.id)}
                  activeOpacity={0.7}
                >
                  <Text style={followerStyles.removeButtonText}>Remove</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <TouchableOpacity
                  style={followerStyles.followBackButton}
                  onPress={() => handleFollowBack(item.id)}
                  activeOpacity={0.7}
                >
                  <Text style={followerStyles.followBackButtonText}>
                    {item.followsYou ? 'Follow Back' : 'Follow'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={followerStyles.messageButton}
                  onPress={() => handleMessage(item.id)}
                  activeOpacity={0.7}
                >
                  <Text style={followerStyles.messageButtonText}>Message</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        )}
      </View>
    );
  }, [handleFollowBack, handleMessage, handleRemove, handleUserPress, userData]);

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
            title={type === 'following' ? 'Following' : 'Followers'}
            countLabel={type === 'following' ? 'Following' : 'Followers'}
            followerCount={totalCount}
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

