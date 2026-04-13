import React, { useState, useCallback, useEffect, useContext } from 'react';
import { View, StyleSheet, StatusBar, Text, TouchableOpacity, Image, Platform, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets, SafeAreaView } from 'react-native-safe-area-context';
import NewGroupView, { Contact } from './components/NewGroupView';
import GradientButton from '../../../components/GradientButton';
import { useNavigation, useRoute } from '@react-navigation/native';
import { styles as newGroupStyles } from './components/styles';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { moderateScale, verticalScale, scale } from '../../../utils/scale';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { UserContext } from '../../../utils/UserContext';

const NewGroupScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  // @ts-ignore
  const { isNewChat = false, isAddingMembers = false, existingGroupId = null, isCommunity = false } = route.params || {};
  const insets = useSafeAreaInsets();
  const { userData }: any = useContext(UserContext);

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [allContacts, setAllContacts] = useState<Contact[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [existingMemberIds, setExistingMemberIds] = useState<string[]>([]);

  const fetchExistingMembers = useCallback(async () => {
    const accessToken = userData?.data?.tokens?.access;
    if (!existingGroupId || !accessToken) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const endpoint = isCommunity ? apiEndPoints.COMMUNITY_DETAILS(existingGroupId) : apiEndPoints.GROUP_DETAILS(existingGroupId);
      const response = await apiCall('GET', endpoint, null, headers);

      if (response?.status === 200) {
        const groupData = response.data?.data || response.data;
        const membersList = groupData.members || [];
        const ids = membersList.map((m: any) => String(m.user?.id || m.user_id || m.id));
        setExistingMemberIds(ids);
      }
    } catch (error) {
      console.error('Fetch existing members error:', error);
    }
  }, [existingGroupId, userData]);

  const fetchUsers = useCallback(async () => {
    const accessToken = userData?.data?.tokens?.access;
    const userId = userData?.data?.user?.id;
    if (!accessToken || !userId) return;

    setIsLoadingUsers(true);
    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', apiEndPoints.FRIENDS_LIST_FOR_GROUP(userId), null, headers);
      if (response?.status === 200) {
        const results = response.data?.users || (Array.isArray(response.data) ? response.data : []);
        const formattedContacts: Contact[] = results.map((user: any) => {
          const profile = user.profile || {};
          const bio = profile.bio || user.bio || 'No bio available';
          const avatarPic = profile.profile_pic || user.profile_pic;
          return {
            id: String(user.id),
            name: user.display_name || (user.first_name ? `${user.first_name} ${user.last_name || ''}`.trim() : '') || user.username || 'User',
            bio: bio,
            avatar: avatarPic ? (avatarPic.startsWith('http') ? avatarPic : `https://api.pullapp.net${avatarPic}`) : null,
            isSelected: false,
          };
        });
        setContacts(formattedContacts);
        setAllContacts(formattedContacts);
      } else {
        showCustomAlertMessage('Error', 'Failed to fetch users', 'danger');
      }
    } catch (error) {
      console.error('Fetch users error:', error);
      showCustomAlertMessage('Error', 'An error occurred while fetching users', 'danger');
    } finally {
      setIsLoadingUsers(false);
    }
  }, [userData]);

  useEffect(() => {
    fetchUsers();
    if (isAddingMembers) {
      fetchExistingMembers();
    }
  }, [fetchUsers, fetchExistingMembers, isAddingMembers]);

  useEffect(() => {
    let filtered = allContacts;

    if (searchQuery.trim() !== '') {
      filtered = filtered.filter(contact =>
        contact.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (isAddingMembers && existingMemberIds.length > 0) {
      filtered = filtered.filter(contact => !existingMemberIds.includes(contact.id));
    }

    setContacts(filtered);
  }, [searchQuery, allContacts, isAddingMembers, existingMemberIds]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleSearchPress = useCallback(() => {
    setIsSearchActive(prev => !prev);
    if (isSearchActive) {
      setSearchQuery('');
    }
  }, [isSearchActive]);

  const handleContactToggle = useCallback((contactId: string) => {
    setContacts((prev) =>
      prev.map((contact) =>
        contact.id === contactId
          ? { ...contact, isSelected: !contact.isSelected }
          : contact
      )
    );
  }, []);

  const handleSelectMembers = useCallback(async () => {
    const selectedContacts = contacts.filter(c => c.isSelected);
    if (selectedContacts.length === 0) {
      showCustomAlertMessage('Error', 'Please select at least one member', 'danger');
      return;
    }

    if (isAddingMembers && existingGroupId) {
      const accessToken = userData?.data?.tokens?.access;
      if (!accessToken) return;

      try {
        setIsLoadingUsers(true);
        const headers = { Authorization: `Bearer ${accessToken}` };
        const body = {
          user_ids: selectedContacts.map(m => m.id),
        };

        const endpoint = isCommunity ? apiEndPoints.COMMUNITY_MEMBERS_ADD(existingGroupId) : apiEndPoints.GROUP_MEMBERS_ADD(existingGroupId);
        const response = await apiCall('POST', endpoint, body, headers);

        if (response?.status === 200 || response?.status === 201) {
          showCustomAlertMessage('Success', 'Members added successfully', 'success');
          navigation.goBack();
        } else {
          showCustomAlertMessage('Error', response?.data?.message || 'Failed to add members', 'danger');
        }
      } catch (error) {
        console.error('Add members error:', error);
        showCustomAlertMessage('Error', 'An error occurred while adding members', 'danger');
      } finally {
        setIsLoadingUsers(false);
      }
    } else {
      const selectedMembers = selectedContacts.map((contact) => ({
        id: contact.id,
        name: contact.name,
        avatar: contact.avatar,
      }));

      // @ts-ignore
      navigation.navigate('CreateGroupDetails', { selectedMembers, isCommunity });
    }
  }, [contacts, navigation, isAddingMembers, existingGroupId, userData, isCommunity]);

  const handleMessage = useCallback(async (item: Contact) => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      setIsLoadingUsers(true);
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('PUT', apiEndPoints.DIRECT_CHAT_CREATE(item.id), null, headers);

      if (response?.status === 200 || response?.status === 201) {
        const chatRoom = response.data?.data || response.data;
        const extractedRoomId = chatRoom.id || chatRoom.room_id || chatRoom.room?.id;

        // @ts-ignore
        navigation.navigate('Chat', {
          contactName: item.name,
          contactStatus: item.bio,
          contactAvatar: item.avatar,
          roomId: extractedRoomId,
          contactId: item.id,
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
      setIsLoadingUsers(false);
    }
  }, [navigation, userData]);

  const getInitials = (name: string) => {
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[parts.length > 0 ? 0 : 0][0]?.toUpperCase() || 'U';
  };

  // Fixed initials logic to be safer
  const safeGetInitials = (name: string) => {
    if (!name) return 'U';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0][0]?.toUpperCase() || 'U';
  };

  const renderContactItem = useCallback(({ item }: { item: Contact }) => {
    return (
      <View style={newGroupStyles.contactItem}>
        <TouchableOpacity
          style={newGroupStyles.contactInfo}
          onPress={() => handleContactToggle(item.id)}
          activeOpacity={0.7}
        >
          <View style={[newGroupStyles.avatarContainer, !item.avatar && { justifyContent: 'center', alignItems: 'center' }]}>
            {item.avatar ? (
              <Image
                source={{ uri: item.avatar }}
                style={newGroupStyles.avatar}
                resizeMode="cover"
              />
            ) : (
              <Text style={{ color: '#ffffff', fontSize: moderateScale(16), fontWeight: 'bold' }}>
                {safeGetInitials(item.name)}
              </Text>
            )}
          </View>
          <View style={newGroupStyles.textContainer}>
            <Text style={newGroupStyles.name}>{item.name}</Text>
            <Text style={newGroupStyles.bio} numberOfLines={2}>{item.bio}</Text>
          </View>
        </TouchableOpacity>

        {isNewChat ? (
          <TouchableOpacity
            style={newGroupStyles.messageButton}
            onPress={() => handleMessage(item)}
            activeOpacity={0.7}
          >
            <Text style={newGroupStyles.messageButtonText}>Message</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[
              newGroupStyles.checkboxContainer,
              item.isSelected && newGroupStyles.checkboxSelected
            ]}
            onPress={() => handleContactToggle(item.id)}
            activeOpacity={0.7}
          >
            {item.isSelected && (
              <Text style={newGroupStyles.checkmarkText}>✓</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    );
  }, [handleContactToggle, handleMessage, isNewChat]);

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
          <NewGroupView
            contacts={contacts}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onBack={handleBack}
            onSearchPress={handleSearchPress}
            isSearchActive={isSearchActive}
            onContactToggle={handleContactToggle}
            onSelectMembers={handleSelectMembers}
            renderContactItem={renderContactItem}
            selectedCount={contacts.filter(c => c.isSelected).length}
            isLoading={isLoadingUsers}
            isNewChat={isNewChat}
            isCommunity={isCommunity}
          />
        </View>
      </LinearGradient>

      {!isNewChat && contacts.some(c => c.isSelected) && (
        <View style={styles.buttonContainerWrapper} pointerEvents="box-none">
          <LinearGradient
            colors={['#0C0E16', '#0B1316', 'rgba(10, 26, 9, 0.4)', '#0A0E16']}
            start={{ x: 0, y: 1 }}
            end={{ x: 0, y: 0 }}
            locations={[0, 0.3, 0.7, 1]}
            style={styles.buttonContainer}
          >
            <SafeAreaView edges={['bottom']} style={styles.buttonSafeArea}>
              <View style={styles.buttonWrapper}>
                <GradientButton
                  title={isCommunity ? "Next" : "Select Members"}
                  onPress={handleSelectMembers}
                />
              </View>
            </SafeAreaView>
          </LinearGradient>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#022D5B',
    position: 'relative',
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  buttonContainerWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    zIndex: 1000,
    elevation: Platform.OS === 'android' ? 8 : 0,
  },
  buttonContainer: {
    width: '100%',
    paddingTop: verticalScale(20),
  },
  buttonSafeArea: {
    paddingTop: 0,
    paddingHorizontal: 0,
  },
  buttonWrapper: {
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(8),
  },
});

export default NewGroupScreen;
