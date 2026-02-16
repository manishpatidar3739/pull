import React, { useState, useCallback, useEffect, useContext } from 'react';
import { View, StyleSheet, StatusBar, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import GroupInfoView, { GroupMember } from './components/GroupInfoView';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { UserContext } from '../../../utils/UserContext';

const GroupInfoScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const routeParams = (route.params as any) || {};

  const { userData }: any = useContext(UserContext);
  const accessToken = userData?.data?.tokens?.access;

  const [groupName, setGroupName] = useState(routeParams.groupName || 'Group');
  const [groupStatus, setGroupStatus] = useState(routeParams.groupStatus || '');
  const [groupAvatar, setGroupAvatar] = useState(routeParams.groupAvatar || null);
  const groupId = routeParams.groupId || '';

  const [members, setMembers] = useState<GroupMember[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUserAdmin, setIsUserAdmin] = useState(false);

  const fetchGroupDetails = useCallback(async () => {
    if (!groupId || !accessToken) return;

    try {
      setIsLoading(true);
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', apiEndPoints.GROUP_DETAILS(groupId), null, headers);

      if (response?.status === 200) {
        const groupData = response.data?.data || response.data;
        setGroupName(groupData.name || groupName);
        setGroupStatus(groupData.description || groupStatus);

        const rawAvatar = groupData.group_pic || groupData.image || groupData.icon;
        if (rawAvatar) {
          setGroupAvatar(rawAvatar.startsWith('http') ? rawAvatar : `https://api.pullapp.net${rawAvatar}`);
        }

        const apiAdmins = groupData.admins || [];
        const adminIds = new Set(apiAdmins.map((a: any) => String(a.id)));
        const currentUserId = String(userData?.data?.user?.id);
        setIsUserAdmin(adminIds.has(currentUserId));

        const apiMembers = groupData.members || [];
        const formattedMembers: GroupMember[] = apiMembers.map((m: any) => {
          const user = m.user || m;
          const profile = user.profile || {};
          const avatarPic = profile.profile_pic || user.profile_pic;
          const userId = String(user.id);
          const isUserAdmin = adminIds.has(userId) || m.is_admin || m.role === 'admin' || m.role === 'owner';
          console.log("=====user===", user)
          return {
            id: userId,
            name: user.display_name || (user.first_name ? `${user.first_name} ${user.last_name || ''}`.trim() : '') || user.username || 'User',
            email: user.email,
            avatar: avatarPic ? (avatarPic.startsWith('http') ? avatarPic : `https://api.pullapp.net${avatarPic}`) : null,
            isAdmin: isUserAdmin,
            postsDisabled: m.posts_disabled || false,
          };
        });
        setMembers(formattedMembers);
      }
    } catch (error) {
      console.error('Fetch group details error:', error);
      showCustomAlertMessage('Error', 'Failed to fetch group details', 'danger');
    } finally {
      setIsLoading(false);
    }
  }, [groupId, accessToken, groupName, groupStatus]);

  useEffect(() => {
    fetchGroupDetails();
  }, [fetchGroupDetails]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleLeaveGroup = useCallback(async () => {
    Alert.alert(
      'Leave Group',
      'Are you sure you want to leave this group?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Leave',
          style: 'destructive',
          onPress: async () => {
            try {
              if (!accessToken) return;
              const headers = { Authorization: `Bearer ${accessToken}` };
              const response = await apiCall('DELETE', apiEndPoints.GROUP_LEAVE(groupId), null, headers);

              if (response?.status === 200 || response?.status === 201) {
                showCustomAlertMessage('Success', 'You have left the group', 'success');
                // @ts-ignore
                navigation.navigate('MainTabs', {
                  screen: 'Feed',
                  params: { initialTab: 'Message' }
                });
              } else {
                showCustomAlertMessage('Error', 'Failed to leave group', 'danger');
              }
            } catch (error) {
              console.error('Leave group error:', error);
              showCustomAlertMessage('Error', 'An error occurred while leaving group', 'danger');
            }
          },
        },
      ]
    );
  }, [groupId, accessToken, navigation]);

  const handleClearChat = useCallback(async () => {
    Alert.alert(
      'Clear Chat',
      'Are you sure you want to clear all messages in this group?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            try {
              if (!accessToken) return;
              const headers = { Authorization: `Bearer ${accessToken}` };
              const response = await apiCall('POST', apiEndPoints.GROUP_CHAT_CLEAR(groupId), null, headers);

              if (response?.status === 200 || response?.status === 201) {
                showCustomAlertMessage('Success', 'Chat cleared', 'success');
              } else {
                showCustomAlertMessage('Error', 'Failed to clear chat', 'danger');
              }
            } catch (error) {
              console.error('Clear chat error:', error);
              showCustomAlertMessage('Error', 'An error occurred while clearing chat', 'danger');
            }
          },
        },
      ]
    );
  }, [groupId, accessToken]);

  const handleAddMembers = useCallback(() => {
    // @ts-ignore
    navigation.navigate('NewGroup', {
      existingGroupId: groupId,
      isAddingMembers: true,
    });
  }, [navigation, groupId]);

  const handleMenuPress = useCallback(() => {
    const menuOptions: any[] = [
      { text: 'Clear Chat', onPress: handleClearChat },
    ];

    if (isUserAdmin) {
      menuOptions.unshift({ text: 'Add Members', onPress: handleAddMembers });
    }

    if (!isUserAdmin) {
      menuOptions.push({ text: 'Leave Group', onPress: handleLeaveGroup, style: 'destructive' });
    }

    menuOptions.push({ text: 'Cancel', style: 'cancel' });

    Alert.alert('Group Options', 'Choose an action', menuOptions);
  }, [handleClearChat, handleLeaveGroup, handleAddMembers, isUserAdmin]);

  const handleMemberPress = useCallback((member: GroupMember) => {
    // @ts-ignore
    navigation.navigate('OtherUserProfile', {
      userId: member.id,
      userName: member.name,
    });
  }, [navigation]);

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
          <GroupInfoView
            groupName={groupName}
            groupStatus={groupStatus}
            groupAvatar={groupAvatar}
            members={members}
            onBack={handleBack}
            onMenuPress={handleMenuPress}
            onMemberPress={handleMemberPress}
            isLoading={isLoading}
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

export default GroupInfoScreen;
