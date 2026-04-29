// @refresh reset
import React, { useState, useCallback, useEffect, useContext, useRef } from 'react';
import { View, StyleSheet, StatusBar, Alert, Share, Platform } from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import GroupInfoView, { GroupMember } from './components/GroupInfoView';
import MemberActionModal from './components/MemberActionModal';
import GroupOptionsModal from './components/GroupOptionsModal';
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
  const type = routeParams.type || 'group';
  const isCommunity = type === 'community';

  const [members, setMembers] = useState<GroupMember[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUserAdmin, setIsUserAdmin] = useState(false);
  const [isUserCreator, setIsUserCreator] = useState(false);
  const [selectedMember, setSelectedMember] = useState<GroupMember | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isGroupOptionsVisible, setIsGroupOptionsVisible] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPrivate, setIsPrivate] = useState(false);
  const [pendingGroupAction, setPendingGroupAction] = useState<'changePhoto' | 'editSettings' | null>(null);
  const isOpeningPhotoPickerRef = useRef(false);

  const fetchGroupDetails = useCallback(async () => {
    if (!groupId || !accessToken) return;

    try {
      setIsLoading(true);
      const headers = { Authorization: `Bearer ${accessToken}` };
      const endpoint = isCommunity ? apiEndPoints.COMMUNITY_DETAILS(groupId) : apiEndPoints.GROUP_DETAILS(groupId);
      const response = await apiCall('GET', endpoint, null, headers);

      if (response?.status === 200) {
        const groupData = response.data?.data || response.data;
        setGroupName(groupData.name || groupName);
        setGroupStatus(groupData.description || groupStatus);

        const rawAvatar = groupData.community_pic || groupData.group_pic || groupData.image || groupData.icon;
        if (rawAvatar) {
          setGroupAvatar(rawAvatar.startsWith('http') ? rawAvatar : `https://api.pullapp.net${rawAvatar}`);
        }

        const apiAdmins = groupData.admins || [];
        const adminIds = new Set(apiAdmins.map((a: any) => String(a.id)));
        const currentUserId = String(userData?.data?.user?.id);
        const apiMembers = groupData.members || [];
        const currentMember = apiMembers.find((m: any) => String(m.user?.id || m.user_id || m.id) === currentUserId);

        const isActuallyAdmin = adminIds.has(currentUserId) ||
          currentMember?.is_admin ||
          currentMember?.role === 'admin' ||
          currentMember?.role === 'owner' ||
          currentMember?.role === 'creator';
        setIsUserAdmin(isActuallyAdmin);

        const isActuallyCreator = currentMember?.role === 'owner' || 
                                   currentMember?.role === 'creator' || 
                                   (groupData.creator && String(groupData.creator.id) === currentUserId) ||
                                   (groupData.owner && String(groupData.owner.id) === currentUserId);
        setIsUserCreator(isActuallyCreator);

        const formattedMembers: GroupMember[] = apiMembers.map((m: any) => {
          const user = m.user || m;
          const username = m.username;
          const profile = user.profile || {};
          const avatarPic = profile.profile_pic || user.profile_pic;
          const userId = String(user.id);
          const isUserAdmin = adminIds.has(userId) || m.is_admin || m.role === 'admin' || m.role === 'owner';
          // Skip "Ghost User" display name — ghost mode doesn't apply outside comments
          const rawName = user.display_name || '';
          const isGhostName = rawName.toLowerCase().includes('ghost');
          const realName = (!isGhostName && rawName) ||
            (user.first_name ? `${user.first_name} ${user.last_name || ''}`.trim() : '') ||
            user.username || m.username || 'User';
          return {
            id: userId,
            name: realName,
            email: user.email,
            avatar: avatarPic ? (avatarPic.startsWith('http') ? avatarPic : `https://api.pullapp.net${avatarPic}`) : null,
            isAdmin: isUserAdmin,
            username: username,
            postsDisabled: m.is_disabled_posting || m.posts_disabled || false,
          };
        });
        setIsMuted(!!groupData.is_muted);
        setIsPrivate(!!groupData.is_private);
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
      isCommunity ? 'Leave Community' : 'Leave Group',
      `Are you sure you want to leave this ${isCommunity ? 'community' : 'group'}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Leave',
          style: 'destructive',
          onPress: async () => {
            try {
              if (!accessToken) return;
              const headers = { Authorization: `Bearer ${accessToken}` };
              const endpoint = isCommunity ? apiEndPoints.COMMUNITY_LEAVE(groupId) : apiEndPoints.GROUP_LEAVE(groupId);
              const response = await apiCall('DELETE', endpoint, null, headers);

              if (response?.status === 200 || response?.status === 201) {
                showCustomAlertMessage('Success', `You have left the ${isCommunity ? 'community' : 'group'}`, 'success');
                // @ts-ignore
                navigation.navigate('MainTabs', {
                  screen: 'Feed',
                  params: { initialTab: 'Message' }
                });
              } else {
                const errorMessage = response?.data?.error || response?.data?.message || 'Failed to leave group';
                showCustomAlertMessage('Error', errorMessage, 'danger');
              }
            } catch (error) {
              console.error('Leave group error:', error);
              const apiErrorMessage =
                // axios style
                (error as any)?.response?.data?.error ||
                (error as any)?.response?.data?.message ||
                // wrapped error style
                (error as any)?.data?.error ||
                (error as any)?.data?.message ||
                'An error occurred while leaving group';
              showCustomAlertMessage('Error', apiErrorMessage, 'danger');
            }
          },
        },
      ]
    );
  }, [groupId, accessToken, navigation]);

  const handleClearChat = useCallback(async () => {
    Alert.alert(
      'Clear Chat',
      `Are you sure you want to clear all messages in this ${isCommunity ? 'community' : 'group'}?`,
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
        isCommunity: isCommunity,
      });
   }, [navigation, groupId]);
 
    const handleHideAlerts = useCallback(async (value: boolean) => {
      try {
        if (!accessToken) return;
        const headers = { Authorization: `Bearer ${accessToken}` };
        const body = { action: value ? 'mute' : 'unmute' };
        
        // Optimistic UI update
        setIsMuted(value);

        const response = await apiCall('POST', apiEndPoints.ROOM_MUTE_TOGGLE(isCommunity ? 'community' : 'group', groupId), body, headers);

        if (response?.status === 200 || response?.status === 201) {
          showCustomAlertMessage(
            'Success',
            value 
              ? `${isCommunity ? 'Community' : 'Group'} notifications muted` 
              : `${isCommunity ? 'Community' : 'Group'} notifications enabled`,
            'success'
          );
        } else {
          // Revert on failure
          setIsMuted(!value);
          showCustomAlertMessage('Error', 'Failed to update notification settings', 'danger');
        }
      } catch (error) {
        console.error('Mute action error:', error);
        setIsMuted(!value);
        showCustomAlertMessage('Error', 'An error occurred', 'danger');
      }
    }, [accessToken, isCommunity, groupId]);
 
   const handleShareGroup = useCallback(async () => {
     try {
       const result = await Share.share({
         message: `Check out our group "${groupName}" on Pull!`,
         title: 'Share Group',
       });
     } catch (error: any) {
       console.error('Share error:', error);
     }
   }, [groupName]);
 
   const handleChangeGroupPhoto = useCallback(async () => {
    if (isOpeningPhotoPickerRef.current) return;
    isOpeningPhotoPickerRef.current = true;
     try {
       const image = await ImagePicker.openPicker({
         width: 800,
         height: 800,
         cropping: true,
         cropperCircleOverlay: false,
         mediaType: 'photo',
         cropperToolbarColor: '#0E1928',
         cropperToolbarWidgetColor: '#FFFFFF',
         cropperStatusBarColor: '#0E1928',
         cropperActiveWidgetColor: '#4CAF50',
         cropperToolbarTitle: 'Edit Photo',
         freeStyleCropEnabled: false,
         showCropGuidelines: true,
         showCropFrame: true,
       });
 
       if (image) {
         setIsLoading(true);
         const formData = new FormData();
         const fileName = image.filename || `group_${Date.now()}.jpg`;
         const photo = {
           uri: Platform.OS === 'ios' ? image.path.replace('file://', '') : image.path,
           type: image.mime || 'image/jpeg',
           name: fileName,
         };
         // @ts-ignore
         formData.append(isCommunity ? 'community_pic' : 'group_pic', photo);
 
         const headers = {
           Authorization: `Bearer ${accessToken}`,
           'Content-Type': 'multipart/form-data',
         };
 
         // Update group/community details using PATCH
         const endpoint = isCommunity ? apiEndPoints.COMMUNITY_DETAILS(groupId) : apiEndPoints.GROUP_DETAILS(groupId);
         const response = await apiCall('PATCH', endpoint, formData, headers);
 
         if (response?.status === 200 || response?.status === 201) {
           showCustomAlertMessage('Success', `${isCommunity ? 'Community' : 'Group'} photo updated successfully`, 'success');
           fetchGroupDetails();
         } else {
           showCustomAlertMessage('Error', 'Failed to update group photo', 'danger');
         }
       }
     } catch (error: any) {
       if (error.code !== 'E_PICKER_CANCELLED') {
         console.error('Change photo error:', error);
         showCustomAlertMessage('Error', 'An error occurred while changing photo', 'danger');
       }
     } finally {
      isOpeningPhotoPickerRef.current = false;
       setIsLoading(false);
     }
   }, [groupId, accessToken, fetchGroupDetails]);
 
  const handleMenuPress = useCallback(() => {
    setIsGroupOptionsVisible(true);
   }, []);

  const closeGroupOptions = useCallback(() => {
    setIsGroupOptionsVisible(false);
  }, []);

  const onAddMembersFromMenu = useCallback(() => {
    closeGroupOptions();
    handleAddMembers();
  }, [closeGroupOptions, handleAddMembers]);

  const onChangePhotoFromMenu = useCallback(() => {
    setPendingGroupAction('changePhoto');
    closeGroupOptions();
  }, [closeGroupOptions]);

  const onEditSettingsFromMenu = useCallback(() => {
    setPendingGroupAction('editSettings');
    closeGroupOptions();
  }, [closeGroupOptions]);

  const onShareFromMenu = useCallback(() => {
    closeGroupOptions();
    handleShareGroup();
  }, [closeGroupOptions, handleShareGroup]);

  const onLeaveFromMenu = useCallback(() => {
    closeGroupOptions();
    handleLeaveGroup();
  }, [closeGroupOptions, handleLeaveGroup]);

  const handleGroupOptionsModalHide = useCallback(() => {
    if (pendingGroupAction === 'changePhoto') {
      setPendingGroupAction(null);
      setTimeout(() => {
        handleChangeGroupPhoto();
      }, 350);
    } else if (pendingGroupAction === 'editSettings') {
      setPendingGroupAction(null);
      setTimeout(() => {
        // @ts-ignore
        navigation.navigate('EditCommunitySettings', {
          groupId,
          groupName,
          groupDescription: groupStatus,
          isPrivate,
          onUpdate: fetchGroupDetails
        });
      }, 350);
    }
  }, [pendingGroupAction, handleChangeGroupPhoto, navigation, groupId, groupName, groupStatus, isPrivate, fetchGroupDetails]);

  const handleMemberPress = useCallback((member: GroupMember) => {
    const currentUserId = String(userData?.data?.user?.id);
    if (member.id === currentUserId) {
      // Don't show modal for self, just go to profile
      // @ts-ignore
      navigation.navigate('Profile');
      return;
    }

    // Open modal for other members
    setSelectedMember(member);
    setIsModalVisible(true);
  }, [navigation, userData]);

  const handleMessageMember = useCallback((member: GroupMember) => {
    // @ts-ignore
    navigation.navigate('Chat', {
      contactName: member.name,
      contactId: member.id,
      isGroupChat: false,
      type: 'direct',
    });
  }, [navigation]);

  const handleToggleAdmin = useCallback(async (member: GroupMember, value: boolean) => {
    try {
      if (!accessToken) return;
      const headers = { Authorization: `Bearer ${accessToken}` };
      const action = value ? 'promote' : 'demote';
      const endpoint = isCommunity ? apiEndPoints.COMMUNITY_MEMBER_ACTION(groupId, member.id, action) : apiEndPoints.GROUP_MEMBER_ACTION(groupId, member.id, action);
      const response = await apiCall('POST', endpoint, null, headers);

      if (response?.status === 200 || response?.status === 201) {
        showCustomAlertMessage('Success', `${member.name} is now ${value ? 'an admin' : 'a member'}`, 'success');
        fetchGroupDetails();
        // Update local modal state if needed
        setSelectedMember(prev => prev ? { ...prev, isAdmin: value } : null);
      } else {
        showCustomAlertMessage('Error', 'Failed to update member role', 'danger');
      }
    } catch (error) {
      console.error('Toggle admin error:', error);
      showCustomAlertMessage('Error', 'An error occurred while updating role', 'danger');
    }
  }, [groupId, accessToken, fetchGroupDetails]);

  const handleTogglePosting = useCallback(async (member: GroupMember, value: boolean) => {
    try {
      if (!accessToken) return;
      const headers = { Authorization: `Bearer ${accessToken}` };
      const action = value ? 'mute' : 'unmute';
      const endpoint = isCommunity ? apiEndPoints.COMMUNITY_MEMBER_ACTION(groupId, member.id, action) : apiEndPoints.GROUP_MEMBER_ACTION(groupId, member.id, action);
      const response = await apiCall('POST', endpoint, null, headers);

      if (response?.status === 200 || response?.status === 201) {
        showCustomAlertMessage('Success', `Posting ${value ? 'disabled' : 'enabled'} for ${member.name}`, 'success');
        fetchGroupDetails();
        // Update local modal state
        setSelectedMember(prev => prev ? { ...prev, postsDisabled: value } : null);
      } else {
        showCustomAlertMessage('Error', 'Failed to update posting permission', 'danger');
      }
    } catch (error) {
      console.error('Toggle posting error:', error);
      showCustomAlertMessage('Error', 'An error occurred while updating permissions', 'danger');
    }
  }, [groupId, accessToken, fetchGroupDetails]);

  const handleKickMember = useCallback(async (member: GroupMember) => {
    Alert.alert(
      'Kick Member',
      `Are you sure you want to remove ${member.name} from the group?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Kick',
          style: 'destructive',
          onPress: async () => {
            try {
              if (!accessToken) return;
              const headers = { Authorization: `Bearer ${accessToken}` };
              const endpoint = isCommunity ? apiEndPoints.COMMUNITY_MEMBER_ACTION(groupId, member.id, 'kick') : apiEndPoints.GROUP_MEMBER_ACTION(groupId, member.id, 'kick');
              const response = await apiCall('POST', endpoint, null, headers);

              if (response?.status === 200 || response?.status === 201) {
                showCustomAlertMessage('Success', `${member.name} removed from group`, 'success');
                setIsModalVisible(false);
                fetchGroupDetails();
              } else {
                showCustomAlertMessage('Error', 'Failed to remove member', 'danger');
              }
            } catch (error) {
              console.error('Kick member error:', error);
              showCustomAlertMessage('Error', 'An error occurred while removing member', 'danger');
            }
          },
        },
      ]
    );
  }, [groupId, accessToken, fetchGroupDetails, isCommunity]);

  const handleAssignCreator = useCallback(async (member: GroupMember) => {
    // Double confirmation for ownership transfer
    Alert.alert(
      'Transfer Ownership',
      `Are you sure you want to transfer ownership of this community to ${member.name}? This action cannot be undone and you will lose your Creator privileges.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm Transfer',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Final Confirmation',
              `Tansfer community to ${member.name}?`,
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Transfer',
                  style: 'destructive',
                  onPress: async () => {
                    try {
                      if (!accessToken) return;
                      const headers = { Authorization: `Bearer ${accessToken}` };
                      const response = await apiCall('POST', apiEndPoints.COMMUNITY_MEMBER_ACTION(groupId, member.id, 'assign_creator'), null, headers);

                      if (response?.status === 200 || response?.status === 201) {
                        showCustomAlertMessage('Success', `Ownership transferred to ${member.name}`, 'success');
                        setIsModalVisible(false);
                        fetchGroupDetails();
                      } else {
                        showCustomAlertMessage('Error', 'Failed to transfer ownership', 'danger');
                      }
                    } catch (error) {
                      console.error('Assign creator error:', error);
                      showCustomAlertMessage('Error', 'An error occurred while transferring ownership', 'danger');
                    }
                  }
                }
              ]
            );
          }
        }
      ]
    );
  }, [groupId, accessToken, fetchGroupDetails]);

  const handleDeleteGroup = useCallback(async () => {
    Alert.alert(
      `Delete ${isCommunity ? 'Community' : 'Group'}`,
      `Are you sure you want to delete this ${isCommunity ? 'community' : 'group'}? This action is permanent and cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              if (!accessToken) return;
              setIsLoading(true);
              const headers = { Authorization: `Bearer ${accessToken}` };
              const endpoint = isCommunity ? apiEndPoints.COMMUNITY_DETAILS(groupId) : apiEndPoints.GROUP_DETAILS(groupId);
              const response = await apiCall('DELETE', endpoint, null, headers);

              if (response?.status === 200 || response?.status === 204 || response?.status === 201) {
                showCustomAlertMessage('Success', `${isCommunity ? 'Community' : 'Group'} deleted successfully`, 'success');
                // @ts-ignore
                navigation.navigate('MainTabs', {
                  screen: 'Feed',
                  params: { initialTab: 'Message' }
                });
              } else {
                showCustomAlertMessage('Error', `Failed to delete ${isCommunity ? 'community' : 'group'}`, 'danger');
              }
            } catch (error) {
              console.error('Delete error:', error);
              showCustomAlertMessage('Error', 'An error occurred while deleting', 'danger');
            } finally {
              setIsLoading(false);
            }
          },
        },
      ]
    );
  }, [groupId, accessToken, isCommunity, navigation]);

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
            isUserAdmin={isUserAdmin}
            currentUserId={String(userData?.data?.user?.id)}
            isCommunity={isCommunity}
          />

          <MemberActionModal
            isVisible={isModalVisible}
            onClose={() => setIsModalVisible(false)}
            member={selectedMember}
            isCurrentUserAdmin={isUserAdmin}
            onMessage={handleMessageMember}
            onToggleAdmin={handleToggleAdmin}
            onToggleDisablePosting={handleTogglePosting}
            onKickMember={handleKickMember}
            isCurrentUserCreator={isUserCreator}
            onAssignCreator={handleAssignCreator}
            isCommunity={isCommunity}
          />

          <GroupOptionsModal
            visible={isGroupOptionsVisible}
            onClose={closeGroupOptions}
            onModalHide={handleGroupOptionsModalHide}
            isMuted={isMuted}
            onToggleMute={handleHideAlerts}
            onAddMembers={onAddMembersFromMenu}
            onChangeGroupPhoto={onChangePhotoFromMenu}
            onShareConversation={onShareFromMenu}
            onLeaveConversation={onLeaveFromMenu}
            onDeleteGroup={handleDeleteGroup}
            isCommunity={isCommunity}
            isUserCreator={isUserCreator}
            isUserAdmin={isUserAdmin}
            onEditCommunitySettings={onEditSettingsFromMenu}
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
