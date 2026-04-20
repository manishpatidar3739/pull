import React, { useState, useMemo, useEffect, useContext, useCallback } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  TextInput,
  Clipboard,
  Alert,
  Platform,
  Linking,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Share from 'react-native-share';
import {
  SEARCH_ICON,
  PROFILE_COPYLINK_ICON,
  PROFILE_SHARETO_ICON,
  PROFILE_WHATSAPP_ICON,
  PROFILE_INSTAGRAM_ICON,
  CHART_ICON,
  REQUEST_ICON,
} from '../../../../theme/constantImages';
import GradientButton from '../../../../components/GradientButton';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { UserContext } from '../../../../utils/UserContext';
import { apiCall } from '../../../../utils/httpClient';
import apiEndPoints from '../../../../utils/apiEndPoints';
import { showCustomAlertMessage } from '../../../../components/showAlertMessage';
import { DimensionsScale } from '../../../../theme/Dimensions';
import { formatChatTimestamp } from '../../../../utils/dateHelpers';

interface Contact {
  id: string;
  name: string;
  avatar?: string;
  type?: 'user' | 'group' | 'community';
  lastMessage?: string;
  rawTimestamp?: string | number;
  isPinned?: boolean;
}

const BASE_URL = 'https://pullapp.net';

interface SharePollModalProps {
  visible: boolean;
  shareType?: 'poll' | 'profile';
  contentId?: string | number;
  onClose: () => void;
  onCopyLink?: () => void;
  onShareTo?: () => void;
  onWhatsApp?: () => void;
  onInstagram?: () => void;
  onCopy?: () => void;
  onShareSuccess?: () => void;
  contacts?: Contact[];
}

/**
 * SharePollModal Component
 * 
 * Modal for sharing a poll - same design as profile share modal
 */
const SharePollModal: React.FC<SharePollModalProps> = ({
  visible,
  shareType = 'poll',
  contentId,
  onClose,
  onCopyLink,
  onShareTo,
  onWhatsApp,
  onInstagram,
  onCopy,
  onShareSuccess,
  contacts = [],
}) => {
  const { userData } = useContext(UserContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContacts, setSelectedContacts] = useState<Contact[]>([]);
  const [conversations, setConversations] = useState<Contact[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);

  // Default contacts if none provided
  const defaultContacts: Contact[] = [
    { id: '1', name: 'Jhon Edwert', avatar: '' },
    { id: '2', name: 'Jhon Edwert', avatar: '' },
    { id: '3', name: 'Jhon Edwert', avatar: '' },
    { id: '4', name: 'Jhon Edwert', avatar: '' },
    { id: '5', name: 'Jhon Edwert', avatar: '' },
    { id: '6', name: 'Jhon Edwert', avatar: '' },
    { id: '7', name: 'Jhon Edwert', avatar: '' },
    { id: '8', name: 'Jhon Edwert', avatar: '' },
    { id: '9', name: 'Jhon Edwert', avatar: '' },
    { id: '10', name: 'Jhon Edwert', avatar: '' },
    { id: '11', name: 'Jhon Edwert', avatar: '' },
    { id: '12', name: 'Jhon Edwert', avatar: '' },
  ];

  // Fetch conversations (matching FeedScreen logic)
  const fetchConversations = useCallback(async () => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      setIsLoadingUsers(true);
      const headers = { Authorization: `Bearer ${accessToken}` };
      const currentUserId = userData?.data?.user?.id;

      const [directRes, groupsRes, pinnedRes, usersRes] = await Promise.allSettled([
        apiCall('GET', apiEndPoints.DIRECT_CHATS_LIST, null, headers),
        apiCall('GET', apiEndPoints.GROUPS_LIST, null, headers),
        apiCall('GET', apiEndPoints.PINNED_CHATS_LIST, null, headers),
        apiCall('GET', apiEndPoints.USERS_LIST, null, headers),
      ]);

      const allConversations: Contact[] = [];
      const seenUserIds = new Set<string>();

      if (directRes.status === 'fulfilled' && directRes.value?.status === 200) {
        const direct = directRes.value.data?.results || (Array.isArray(directRes.value.data) ? directRes.value.data : []);
        direct.forEach((item: any) => {
          let otherUser = item.other_user;
          if (!otherUser && item.members && Array.isArray(item.members)) {
            otherUser = item.members.find((m: any) => String(m.id) !== String(currentUserId));
          }
          if (!otherUser && item.members && item.members.length > 0) otherUser = item.members[0];

          const displayName = otherUser?.display_name ||
            (otherUser?.first_name ? `${otherUser.first_name} ${otherUser.last_name || ''}`.trim() : '') ||
            otherUser?.username || item.name?.replace('Chat: ', '') || 'User';

          const avatarUrl = otherUser?.profile_pic ? `https://api.pullapp.net${otherUser.profile_pic}` : null;

          // For direct share API, receiver_id must be the target user id (not room id).
          const recipientId = String(otherUser?.id || item.id);
          if (otherUser?.id) seenUserIds.add(String(otherUser.id));

          allConversations.push({
            id: recipientId,
            name: displayName,
            avatar: avatarUrl || undefined,
            type: 'user',
            isPinned: !!item.is_pinned,
            rawTimestamp: item.last_message?.created_at || item.created_at || item.updated_at,
          });
        });
      }

      if (groupsRes.status === 'fulfilled' && groupsRes.value?.status === 200) {
        const groups = groupsRes.value.data?.results || (Array.isArray(groupsRes.value.data) ? groupsRes.value.data : []);
        groups.forEach((item: any) => {
          if (item.name && item.name.startsWith('Chat: ')) return;
          allConversations.push({
            id: String(item.id),
            name: item.name || 'Group',
            avatar: item.group_pic ? `https://api.pullapp.net${item.group_pic}` : undefined,
            type: 'group',
            isPinned: !!item.is_pinned,
            rawTimestamp: item.last_message?.created_at || item.created_at || item.updated_at,
          });
        });
      }

      // Add pinned chats specifically if not already present
      if (pinnedRes.status === 'fulfilled' && pinnedRes.value?.status === 200) {
        const pinnedData = pinnedRes.value.data?.results || (Array.isArray(pinnedRes.value.data) ? pinnedRes.value.data : []);
        pinnedData.forEach((item: any) => {
          if (allConversations.some(c => c.id === String(item.id))) return;

          let otherUser = item.other_user;
          const isGroup = item.type === 'group' || !!item.group_pic || !item.other_user;

          if (!isGroup) {
            if (!otherUser && item.members && Array.isArray(item.members)) {
              otherUser = item.members.find((m: any) => String(m.id) !== String(currentUserId));
            }
          }

          const displayName = item.name || otherUser?.display_name ||
            (otherUser?.first_name ? `${otherUser.first_name} ${otherUser.last_name || ''}`.trim() : '') ||
            (isGroup ? 'Group' : 'User');

          if (otherUser?.id) seenUserIds.add(String(otherUser.id));

          const rawAvatar = item.group_pic || otherUser?.profile_pic;
          const avatarUrl = rawAvatar ? `https://api.pullapp.net${rawAvatar}` : null;

          allConversations.push({
            // For direct entries in pinned list, use user id for receiver_id.
            id: String(isGroup ? item.id : (otherUser?.id || item.id)),
            name: displayName,
            avatar: avatarUrl || undefined,
            type: isGroup ? 'group' : 'user',
            isPinned: true,
            rawTimestamp: item.last_message?.created_at || item.created_at || item.updated_at,
          });
        });
      }

      // Add general users listing if not already seen in conversations
      if (usersRes.status === 'fulfilled' && usersRes.value?.status === 200) {
        const users = usersRes.value.data?.users || usersRes.value.data?.results || (Array.isArray(usersRes.value.data) ? usersRes.value.data : []);
        users.forEach((user: any) => {
          if (seenUserIds.has(String(user.id))) return;
          if (String(user.id) === String(currentUserId)) return;

          const displayName = `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.display_name || user.username || 'User';
          const avatarUrl = user.profile?.profile_pic ? `https://api.pullapp.net${user.profile.profile_pic}` : (user.profile_pic ? `https://api.pullapp.net${user.profile_pic}` : undefined);

          allConversations.push({
            id: String(user.id),
            name: displayName,
            avatar: avatarUrl || undefined,
            type: 'user',
            isPinned: false,
            rawTimestamp: undefined,
          });
        });
      }

      // Final sort: Pinned first, then by timestamp
      allConversations.sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        const timeA = a.rawTimestamp ? new Date(a.rawTimestamp).getTime() : 0;
        const timeB = b.rawTimestamp ? new Date(b.rawTimestamp).getTime() : 0;
        return timeB - timeA;
      });

      setConversations(allConversations);
    } catch (error) {
      console.error('Fetch conversations error:', error);
    } finally {
      setIsLoadingUsers(false);
    }
  }, [userData]);

  useEffect(() => {
    if (visible) {
      fetchConversations();
    }
  }, [visible, fetchConversations]);

  const contactsList = conversations.length > 0 ? conversations : defaultContacts;

  const filteredContacts = useMemo(() => {
    if (!Array.isArray(contactsList)) return [];
    if (!searchQuery.trim()) {
      return contactsList;
    }
    const query = searchQuery.toLowerCase().trim();
    return contactsList.filter((contact) =>
      contact && contact.name && contact.name.toLowerCase().includes(query)
    );
  }, [contactsList, searchQuery]);

  const handleClose = () => {
    setSearchQuery('');
    setSelectedContacts([]);
    onClose();
  };

  const handleNativeShare = async (platform: string) => {
    if (!contentId) return;

    const shareUrl = shareType === 'poll'
      ? `${BASE_URL}/polls/${contentId}`
      : `${BASE_URL}/profile/${contentId}`;

    const message = shareType === 'poll'
      ? `Check out this poll on Pull: ${shareUrl}`
      : `Check out this profile on Pull: ${shareUrl}`;

    try {
      if (platform === 'copy_link' || platform === 'copy') {
        Clipboard.setString(shareUrl);
        Alert.alert('Link copied to clipboard!');
        await handleShareContent(platform);
        return;
      }

      if (platform === 'sms') {
        const smsMessage = encodeURIComponent(message);
        const url = Platform.OS === 'ios' ? `sms:&body=${smsMessage}` : `sms:?body=${smsMessage}`;
        Linking.openURL(url).catch((err) => console.error('Failed to open SMS', err));
        await handleShareContent('sms');
        return;
      }

      let shareOptions: any = {
        title: shareType === 'poll' ? 'Share Poll' : 'Share Profile',
        message: message,
        url: shareUrl,
      };

      // Handle specific platforms using shareSingle if applicable, 
      // or open with a preferred social platform.
      if (platform === 'whatsapp') {
        shareOptions.social = Share.Social.WHATSAPP;
        await Share.shareSingle(shareOptions);
      } else if (platform === 'instagram') {
        shareOptions.social = Share.Social.INSTAGRAM;
        await Share.shareSingle(shareOptions);
      } else if (platform === 'facebook') {
        shareOptions.social = Share.Social.FACEBOOK;
        await Share.shareSingle(shareOptions);
      } else if (platform === 'messenger') {
        shareOptions.social = Share.Social.MESSENGER;
        await Share.shareSingle(shareOptions);
      } else {
        // Default to a generic open if no specific platform or for "Share to..."
        await Share.open(shareOptions);
      }

      // Record the share event in the backend
      await handleShareContent(platform || 'other');
      console.log('Shared successfully');
    } catch (error: any) {
      if (error && error.message && error.message.includes('User did not share')) {
        console.log('Share dismissed');
      } else {
        console.error('react-native-share error:', error.message);
        // Robust fallback to Share.open if shareSingle fails
        try {
          await Share.open({
            message: message,
            url: shareUrl,
          });
        } catch (fallbackError) {
          console.error('Fallback sharing error:', fallbackError);
        }
      }
    }
  };

  const handleShareContent = async (platform: string) => {
    const accessToken = userData?.data?.tokens?.access;
    if (!contentId || !accessToken) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };

      if (shareType === 'poll') {
        const payload = {
          poll_id: contentId,
          platform: platform,
        };
        const response = await apiCall('POST', apiEndPoints.SHARE_POLL, payload, headers);
        if (response?.status === 200 || response?.status === 201) {
          console.log('Poll shared successfully');
          onShareSuccess?.();
        }
      } else {
        const payload = {
          profile_owner: contentId,
          platform: platform,
        };
        const response = await apiCall('POST', apiEndPoints.SHARE_PROFILE, payload, headers);
        if (response?.status === 200 || response?.status === 201) {
          console.log('Profile shared successfully');
          onShareSuccess?.();
        }
      }
    } catch (error) {
      console.error(`Share ${shareType} error:`, error);
    }
  };

  const handleContactToggle = (contact: Contact) => {
    setSelectedContacts(prev => {
      const safePrev = Array.isArray(prev) ? prev : [];
      if (safePrev.some(c => c.id === contact.id)) {
        return safePrev.filter(c => c.id !== contact.id);
      } else {
        return [...safePrev, contact];
      }
    });
  };

  const handleDirectSharePoll = async (id: string, type: 'user' | 'group' | 'community' = 'user') => {
    const accessToken = userData?.data?.tokens?.access;
    if (!contentId || !accessToken) return false;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const payload: any = {
        poll_id: contentId,
        room_type: type === 'user' ? 'direct' : type,
      };

      if (type === 'user') {
        payload.receiver_id = id;
      } else {
        payload.room_id = id;
      }

      const response = await apiCall('POST', apiEndPoints.CHAT_SHARE_POLL, payload, headers);

      if (response?.status === 200 || response?.status === 201) {
        console.log(`Poll shared with ${type} ${id} successfully`);
        return true;
      }
      return false;
    } catch (error) {
      const status = (error as any)?.response?.status;
      const apiMessage =
        (error as any)?.response?.data?.error ||
        (error as any)?.response?.data?.message ||
        (error as any)?.message;

      if (status === 400) {
        showCustomAlertMessage('Info', apiMessage || 'Unable to share this pull in the selected chat', 'info');
      } else {
        showCustomAlertMessage('Error', 'Failed to share pull. Please try again.', 'danger');
      }

      console.error(`Share poll error for ${type} ${id}:`, error);
      return false;
    }
  };

  const handleDirectShareProfile = async (id: string, type: 'user' | 'group' | 'community' = 'user') => {
    const accessToken = userData?.data?.tokens?.access;
    if (!contentId || !accessToken) return false;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const payload: any = {
        shared_user_id: contentId,
        room_type: type === 'user' ? 'direct' : type,
      };

      if (type === 'user') {
        payload.receiver_id = id;
      } else {
        payload.room_id = id;
      }

      const response = await apiCall('POST', apiEndPoints.CHAT_SHARE_PROFILE, payload, headers);

      if (response?.status === 200 || response?.status === 201) {
        console.log(`Profile shared with ${type} ${id} successfully`);
        return true;
      }
      return false;
    } catch (error) {
      const status = (error as any)?.response?.status;
      const apiMessage =
        (error as any)?.response?.data?.error ||
        (error as any)?.response?.data?.message ||
        (error as any)?.message;

      if (status === 400) {
        showCustomAlertMessage('Info', apiMessage || 'Unable to share this profile in the selected chat', 'info');
      } else {
        showCustomAlertMessage('Error', 'Failed to share profile. Please try again.', 'danger');
      }

      console.error(`Share profile error for ${type} ${id}:`, error);
      return false;
    }
  };

  const handleSendToNewGroup = async () => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken || selectedContacts.length < 2) return;

    try {
      setIsLoadingUsers(true);
      const headers = {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'multipart/form-data',
      };

      const formData = new FormData();
      const groupName = selectedContacts.map(c => c.name.split(' ')[0]).join(', ').substring(0, 30);
      formData.append('name', groupName);
      formData.append('description', 'Group created from Share Poll');
      formData.append('is_private', 'false');

      selectedContacts.forEach(contact => {
        formData.append('member_ids', contact.id);
      });

      const response = await apiCall('POST', apiEndPoints.GROUP_CREATE, formData, headers);

      if (response?.status === 201 || response?.status === 200) {
        const chatRoom = response.data?.data || response.data;
        const newGroupId = chatRoom.id || chatRoom.room_id || chatRoom.room?.id;

        if (newGroupId) {
          if (shareType === 'poll') {
            await handleDirectSharePoll(String(newGroupId), 'group');
            showCustomAlertMessage('Success', 'New group created and poll shared!', 'success');
          } else {
            await handleDirectShareProfile(String(newGroupId), 'group');
            showCustomAlertMessage('Success', 'New group created and profile shared!', 'success');
          }
          handleClose();
          onShareSuccess?.();
        }
      } else {
        showCustomAlertMessage('Error', 'Failed to create group', 'danger');
      }
    } catch (error) {
      console.error('Create group error:', error);
      showCustomAlertMessage('Error', 'Something went wrong while creating group', 'danger');
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const handleSend = async (mode: 'single' | 'separate' | 'group') => {
    if (selectedContacts.length === 0) return;

    if (mode === 'group') {
      await handleSendToNewGroup();
      return;
    }

    setIsLoadingUsers(true);
    let successCount = 0;
    for (const contact of selectedContacts) {
      const idToUse = contact.id;
      if (shareType === 'poll') {
        const shared = await handleDirectSharePoll(idToUse, contact.type || 'user');
        if (shared) successCount += 1;
      } else {
        const shared = await handleDirectShareProfile(idToUse, contact.type || 'user');
        if (shared) {
          successCount += 1;
          // Also record external share for analytics tracking
          await handleShareContent('in_app_send');
        }
      }
    }
    setIsLoadingUsers(false);

    if (successCount > 0) {
      onShareSuccess?.();
      showCustomAlertMessage('Success', `Shared successfully with ${successCount} recipient(s)`, 'success');
      handleClose();
    } else {
      showCustomAlertMessage('Info', 'Pull was not shared to any recipient', 'info');
    }
  };

  const renderContactItem = ({ item }: { item: Contact }) => {
    const isSelected = selectedContacts.some(c => c.id === item.id);
    const isGroup = item.type === 'group' || item.type === 'community';

    const renderAvatar = () => {
      if (isGroup) {
        return (
          <LinearGradient
            colors={['#4CAF50', '#2196F3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatarGradientSquare}
          >
            <View style={styles.avatarSquare}>
              {item.avatar && (item.avatar.startsWith('http') || item.avatar.startsWith('https')) ? (
                <Image
                  source={{ uri: item.avatar }}
                  style={{ width: '100%', height: '100%', borderRadius: verticalScale(6) }}
                  resizeMode="cover"
                />
              ) : (
                <Image source={REQUEST_ICON} style={styles.groupIcon} resizeMode="contain" />
              )}
            </View>
          </LinearGradient>
        );
      }

      return (
        <View style={styles.contactAvatar}>
          {item.avatar ? (
            <Image source={{ uri: item.avatar }} style={{ width: '100%', height: '100%', borderRadius: scale(24) }} resizeMode="cover" />
          ) : (
            <View style={[styles.contactAvatar, { marginRight: 0, borderWidth: 0, backgroundColor: '#3a4a5c' }]}>
              <Text style={styles.contactAvatarText}>
                {item.name.split(' ').filter(p => p.length > 0).slice(0, 2).map(p => p[0]?.toUpperCase()).join('') || item.name.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
        </View>
      );
    };

    return (
      <TouchableOpacity
        style={styles.contactItem}
        activeOpacity={0.7}
        onPress={() => handleContactToggle(item)}
      >
        <View style={styles.avatarContainer}>
          {renderAvatar()}
        </View>
        <View style={styles.contactInfo}>
          <Text style={[styles.contactName, !item.rawTimestamp && { marginBottom: 0 }]} numberOfLines={1}>
            {item.name}
          </Text>
          {item.rawTimestamp && (
            <Text style={styles.statusText} numberOfLines={1}>
              {item.lastMessage || (item.type === 'group' ? 'Group chat' : 'Active')} • {formatChatTimestamp(String(item.rawTimestamp))}
            </Text>
          )}
        </View>
        <View style={[styles.circleCheckbox, isSelected && styles.circleCheckboxSelected]}>
          {isSelected && (
            <View style={styles.circleInner} />
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={handleClose}
      >
        <TouchableOpacity
          style={styles.modalContainer}
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.grabHandle} />

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <View style={styles.searchBar}>
              <Image source={SEARCH_ICON} style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search"
                placeholderTextColor="#677489"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
          </View>

          <View style={styles.divider} />

          {/* Contacts List */}
          <View style={{ height: DimensionsScale.height * 0.45 }}>
            {isLoadingUsers && conversations.length === 0 ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#ffffff" />
              </View>
            ) : (
              <View style={{ flex: 1 }}>
                <ScrollView
                  style={{ flex: 1 }}
                  contentContainerStyle={[
                    styles.contactsContainer,
                    styles.contactsList,
                    { paddingBottom: verticalScale(120) }
                  ]}
                  showsVerticalScrollIndicator={false}
                >
                  {filteredContacts.length > 0 ? (
                    filteredContacts.map((item) => (
                      <React.Fragment key={item.id}>
                        {renderContactItem({ item })}
                      </React.Fragment>
                    ))
                  ) : (
                    <View style={styles.emptyContainer}>
                      <Text style={styles.emptyText}>No contacts found</Text>
                    </View>
                  )}
                </ScrollView>

                {/* Bottom Action Area (Instagram Style) */}
                {selectedContacts.length > 0 && (
                  <View style={styles.bottomMessagingArea}>
                    <View style={styles.sendButtonsContainer}>
                      {selectedContacts.length === 1 ? (
                        <TouchableOpacity
                          style={styles.sendButtonSingle}
                          onPress={() => handleSend('single')}
                        >
                          <Text style={styles.sendButtonText}>Send</Text>
                        </TouchableOpacity>
                      ) : (
                        <>
                          <TouchableOpacity
                            style={styles.sendButtonSeparate}
                            onPress={() => handleSend('separate')}
                          >
                            <Text style={styles.sendButtonText}>Send separately</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={styles.sendButtonNewGroup}
                            onPress={() => handleSend('group')}
                          >
                            <Text style={styles.sendButtonText}>Send to new group chat ({selectedContacts.length})</Text>
                          </TouchableOpacity>
                        </>
                      )}
                    </View>
                  </View>
                )}
              </View>
            )}
          </View>

          <View style={styles.divider} />

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => {
                handleNativeShare('copy_link');
                onCopyLink?.();
                handleClose();
              }}
              activeOpacity={0.7}
            >
              <View style={styles.actionButton}>
                <Image source={PROFILE_COPYLINK_ICON} style={styles.actionIcon} />
              </View>
              <Text style={styles.actionLabel} numberOfLines={1}>Copy Link</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => {
                handleNativeShare('native_share');
                onShareTo?.();
                handleClose();
              }}
              activeOpacity={0.7}
            >
              <View style={styles.actionButton}>
                <Image source={PROFILE_SHARETO_ICON} style={styles.actionIcon} />
              </View>
              <Text style={styles.actionLabel} numberOfLines={1}>Share to...</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => {
                handleNativeShare('whatsapp');
                onWhatsApp?.();
                handleClose();
              }}
              activeOpacity={0.7}
            >
              <View style={styles.actionButton}>
                <Image source={PROFILE_WHATSAPP_ICON} style={styles.actionIcon} />
              </View>
              <Text style={styles.actionLabel} numberOfLines={1}>WhatsApp</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => {
                handleNativeShare('instagram');
                onInstagram?.();
                handleClose();
              }}
              activeOpacity={0.7}
            >
              <View style={styles.actionButton}>
                <Image source={PROFILE_INSTAGRAM_ICON} style={styles.actionIcon} />
              </View>
              <Text style={styles.actionLabel} numberOfLines={1}>Instagram</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => {
                handleNativeShare('copy');
                onCopy?.();
                handleClose();
              }}
              activeOpacity={0.7}
            >
              <View style={styles.actionButton}>
                <Image source={PROFILE_COPYLINK_ICON} style={styles.actionIcon} />
              </View>
              <Text style={styles.actionLabel} numberOfLines={1}>Copy</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    width: '100%',
    maxHeight: '70%',
    backgroundColor: '#131926',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
  },
  searchContainer: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(16),
  },
  grabHandle: {
    width: scale(40),
    height: scale(4),
    backgroundColor: '#3a4a5c',
    borderRadius: moderateScale(2),
    alignSelf: 'center',
    marginTop: verticalScale(12),
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#202A3A',
    borderRadius: moderateScale(25),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
  },
  searchIcon: {
    width: scale(18),
    height: scale(18),
    tintColor: '#9ca3af',
    marginRight: scale(10),
    resizeMode: 'contain',
  },
  searchInput: {
    flex: 1,
    color: '#677489',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  contactsContainer: {
    paddingTop: verticalScale(16),
    paddingHorizontal: scale(20),
  },
  contactsList: {
    paddingBottom: verticalScale(10),
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(10)
  },
  contactAvatar: {
    width: scale(48),
    height: scale(48),
    borderRadius: scale(24),
    backgroundColor: '#3a4a5c',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 0,
    borderWidth: 1,
    borderColor: '#ffffff',
  },
  avatarContainer: {
    marginRight: scale(12),
  },
  avatarGradientSquare: {
    width: scale(48),
    height: scale(48),
    borderRadius: verticalScale(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarSquare: {
    width: scale(44),
    height: scale(44),
    borderRadius: verticalScale(8),
    backgroundColor: '#364154',
    justifyContent: 'center',
    alignItems: 'center',
  },
  groupIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#ffffff',
  },
  contactAvatarText: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  contactInfo: {
    flex: 1,
    flexDirection: 'column',
  },
  contactName: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '500',
    marginBottom: verticalScale(4),
  },
  contactStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chartIcon: {
    width: scale(14),
    height: scale(14),
    marginRight: scale(6),
    resizeMode: 'contain',
  },
  statusText: {
    color: '#9ca3af',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  circleCheckbox: {
    width: scale(20),
    height: scale(20),
    borderRadius: scale(12),
    borderWidth: 1.5,
    borderColor: '#fff',
    marginLeft: scale(12),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  circleCheckboxSelected: {
    backgroundColor: '#0095f6', // Instagram Blue
    borderColor: '#0095f6',
  },
  circleInner: {
    width: scale(12),
    height: scale(12),
    borderRadius: scale(20),
    backgroundColor: '#ffffff',
  },
  bottomMessagingArea: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#131926',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: verticalScale(10),
    paddingBottom: verticalScale(10),
  },
  sendButtonsContainer: {
    paddingHorizontal: scale(20),
    marginTop: verticalScale(10),
  },
  sendButtonSingle: {
    backgroundColor: '#0095f6',
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(10),
    alignItems: 'center',
  },
  sendButtonSeparate: {
    backgroundColor: '#0095f6',
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(10),
    alignItems: 'center',
    marginBottom: verticalScale(8),
  },
  sendButtonNewGroup: {
    backgroundColor: '#3a4a5c',
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(10),
    alignItems: 'center',
  },
  sendButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.bold,
    fontWeight: '700',
  },
  actionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(16),
    justifyContent: 'space-around',
    backgroundColor: '#202A3A',
    paddingBottom: verticalScale(30),
  },
  actionItem: {
    alignItems: 'center',
    paddingHorizontal: scale(4),
    width: scale(70),
  },
  actionButton: {
    width: scale(56),
    height: scale(56),
    borderRadius: scale(28),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(8),
  },
  actionIcon: {
    width: scale(40),
    height: scale(40),
    resizeMode: 'contain',
  },
  actionLabel: {
    color: '#ffffff',
    fontSize: moderateScale(11),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    textAlign: 'center',
    width: '100%',
  },
  emptyContainer: {
    paddingVertical: verticalScale(40),
    alignItems: 'center',
  },
  emptyText: {
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SharePollModal;

