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
import Share from 'react-native-share';
import {
  SEARCH_ICON,
  PROFILE_COPYLINK_ICON,
  PROFILE_SHARETO_ICON,
  PROFILE_WHATSAPP_ICON,
  PROFILE_INSTAGRAM_ICON,
  CHART_ICON,
} from '../../../../theme/constantImages';
import GradientButton from '../../../../components/GradientButton';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { UserContext } from '../../../../utils/UserContext';
import { apiCall } from '../../../../utils/httpClient';
import apiEndPoints from '../../../../utils/apiEndPoints';
import { showCustomAlertMessage } from '../../../../components/showAlertMessage';
import { DimensionsScale } from '../../../../theme/Dimensions';

interface Contact {
  id: string;
  name: string;
  avatar?: string;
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
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const [usersList, setUsersList] = useState<Contact[]>([]);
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

  // Fetch users list from API
  const fetchUsers = useCallback(async () => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      setIsLoadingUsers(true);
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', apiEndPoints.USERS_LIST, null, headers);

      if (response?.status === 200) {
        const results = response.data?.users || response.data?.results || (Array.isArray(response.data) ? response.data : []);
        const mappedUsers: Contact[] = results.map((user: any) => ({
          id: String(user.id),
          name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.display_name || user.username || 'User',
          avatar: user.profile?.profile_pic ? `https://api.pullapp.net${user.profile.profile_pic}` : (user.profile_pic ? `https://api.pullapp.net${user.profile_pic}` : undefined),
        }));
        setUsersList(mappedUsers);
      }
    } catch (error) {
      console.error('Fetch users error:', error);
    } finally {
      setIsLoadingUsers(false);
    }
  }, [userData]);

  useEffect(() => {
    if (visible) {
      fetchUsers();
    }
  }, [visible, fetchUsers]);

  const safeContacts = contacts && Array.isArray(contacts) ? contacts : [];
  const contactsList = usersList.length > 0 ? usersList : (safeContacts.length > 0 ? safeContacts : defaultContacts);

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
        }
      } else {
        const payload = {
          profile_owner: contentId,
          platform: platform,
        };
        const response = await apiCall('POST', apiEndPoints.SHARE_PROFILE, payload, headers);
        if (response?.status === 200 || response?.status === 201) {
          console.log('Profile shared successfully');
        }
      }
    } catch (error) {
      console.error(`Share ${shareType} error:`, error);
    }
  };

  const handleContactToggle = (contactId: string) => {
    setSelectedContacts(prev => {
      const safePrev = Array.isArray(prev) ? prev : [];
      if (safePrev.includes(contactId)) {
        return safePrev.filter(id => id !== contactId);
      } else {
        return [...safePrev, contactId];
      }
    });
  };

  const handleDirectSharePoll = async (receiverId: string) => {
    const accessToken = userData?.data?.tokens?.access;
    if (!contentId || !accessToken) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const payload = {
        poll_id: contentId,
        receiver_id: receiverId,
        room_type: 'direct',
      };
      const response = await apiCall('POST', apiEndPoints.CHAT_SHARE_POLL, payload, headers);
      if (response?.status === 200 || response?.status === 201) {
        console.log(`Poll shared with user ${receiverId} successfully`);
      }
    } catch (error) {
      console.error(`Direct share poll error for user ${receiverId}:`, error);
    }
  };

  const handleSendToUsers = async () => {
    if (selectedContacts.length === 0) return;

    for (const userId of selectedContacts) {
      if (shareType === 'poll') {
        await handleDirectSharePoll(userId);
      } else {
        // Fallback or existing behavior for profile sharing if applicable
        await handleShareContent('in_app_send');
      }
    }

    onShareSuccess?.();
    showCustomAlertMessage('Success', `Shared successfully with ${selectedContacts.length} user(s)`, 'success');
    handleClose();
  };

  const renderContactItem = ({ item }: { item: Contact }) => {
    const isSelected = selectedContacts.includes(item.id);
    return (
      <TouchableOpacity
        style={styles.contactItem}
        activeOpacity={0.7}
        onPress={() => handleContactToggle(item.id)}
      >
        <View style={styles.contactAvatar}>
          {item.avatar ? (
            <Image source={{ uri: item.avatar }} style={{ width: '100%', height: '100%', borderRadius: scale(24) }} resizeMode="cover" />
          ) : (
            <Text style={styles.contactAvatarText}>
              {item.name.split(' ').filter(p => p.length > 0).slice(0, 2).map(p => p[0]?.toUpperCase()).join('') || item.name.charAt(0).toUpperCase()}
            </Text>
          )}
        </View>
        <View style={styles.contactInfo}>
          <Text style={styles.contactName} numberOfLines={1}>
            {item.name}
          </Text>
        </View>
        <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
          {isSelected && (
            <Text style={styles.checkmark}>✓</Text>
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
            {isLoadingUsers ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#ffffff" />
              </View>
            ) : (
              <View style={{ flex: 1, paddingBottom: verticalScale(10) }}>
                <ScrollView
                  style={{ flex: 1 }}
                  contentContainerStyle={[
                    styles.contactsContainer, 
                    styles.contactsList, 
                    { paddingBottom: verticalScale(80) }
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
                {selectedContacts.length > 0 && (
                  <View style={{ 
                    position: 'absolute', 
                    bottom: verticalScale(16), 
                    left: scale(20), 
                    right: scale(20),
                    zIndex: 10,
                  }}>
                    <GradientButton
                      title="Send"
                      onPress={handleSendToUsers}
                    />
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
    marginRight: scale(12),
    borderWidth: 1,
    borderColor: '#ffffff',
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
  checkbox: {
    width: scale(20),
    height: scale(20),
    borderRadius: moderateScale(10),
    borderWidth: 2,
    borderColor: '#ffffff',
    marginLeft: scale(12),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkboxSelected: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  sendButton: {
    backgroundColor: '#84CC16',
    marginHorizontal: scale(20),
    marginVertical: verticalScale(10),
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonText: {
    color: '#000000',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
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

