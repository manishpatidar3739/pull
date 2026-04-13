import React, { useState, useCallback, useEffect } from 'react';
import { View, StyleSheet, StatusBar, Platform, Keyboard, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CreateGroupDetailsView, { SelectedMember } from './components/CreateGroupDetailsView';
import { useNavigation, useRoute } from '@react-navigation/native';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ADD_A_PHOTO_ICON, NEW_COMMUNITY_ICON } from '../../../theme/constantImages';
import { styles as viewStyles } from './components/styles';
import { UserContext } from '../../../utils/UserContext';
import { useContext } from 'react';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';

const CreateGroupDetailsScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const insets = useSafeAreaInsets();
  const { userData }: any = useContext(UserContext);
  const [isLoading, setIsLoading] = useState(false);

  // Get selected members from route params
  const routeParams = (route.params as any) || {};
  const selectedMembers: SelectedMember[] = routeParams.selectedMembers || [];
  const isCommunity = routeParams.isCommunity || false;

  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');
  const [groupImage, setGroupImage] = useState<string | null>(null);
  const [groupImageData, setGroupImageData] = useState<any>(null);
  const [isPrivate, setIsPrivate] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  // Keyboard listeners
  useEffect(() => {
    // Listen to keyboard events for both iOS and Android
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const keyboardWillShow = Keyboard.addListener(showEvent, (e) => {
      console.log('Keyboard showing, height:', e.endCoordinates.height);
      setKeyboardHeight(e.endCoordinates.height);
    });

    const keyboardWillHide = Keyboard.addListener(hideEvent, () => {
      console.log('Keyboard hiding');
      setKeyboardHeight(0);
    });

    return () => {
      keyboardWillShow.remove();
      keyboardWillHide.remove();
    };
  }, []);

  // Render function for file URI
  const renderFileUri = useCallback(() => {
    if (groupImage) {
      return (
        <Image
          source={{ uri: groupImage }}
          style={viewStyles.groupImage}
          resizeMode="cover"
        />
      );
    } else {
      return (
        <View style={viewStyles.cameraIconContainer}>
          <Image
            source={ADD_A_PHOTO_ICON}
            style={viewStyles.cameraIcon}
            resizeMode="contain"
          />
        </View>
      );
    }
  }, [groupImage]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleGroupNameChange = useCallback((text: string) => {
    setGroupName(text);
  }, []);

  const handleDescriptionChange = useCallback((text: string) => {
    setGroupDescription(text);
  }, []);

  const handleImageChange = useCallback((source: any) => {
    setGroupImage(source.uri);
    setGroupImageData(source);
  }, []);

  const handleCreateGroup = useCallback(async () => {
    if (!groupName.trim()) {
      showCustomAlertMessage('Error', `Please enter a ${isCommunity ? 'community' : 'group'} name`, 'danger');
      return;
    }

    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) {
      showCustomAlertMessage('Error', 'Session expired. Please login again.', 'danger');
      return;
    }

    try {
      setIsLoading(true);
      const formData = new FormData();
      formData.append('name', groupName.trim());
      formData.append('description', groupDescription.trim());
      formData.append('is_private', isPrivate ? 'true' : 'false');

      // Add member IDs as individual appends for array-like behavior in FormData
      selectedMembers.forEach(member => {
        formData.append('member_ids', member.id);
      });

      // Add group image if selected
      if (groupImageData) {
        let fileName = groupImageData.fileName || `group_${Date.now()}.jpg`;

        // Extension fix for backend compatibility
        if (
          groupImageData.type === 'image/jpeg' &&
          !fileName.toLowerCase().endsWith('.jpg') &&
          !fileName.toLowerCase().endsWith('.jpeg')
        ) {
          fileName = fileName.replace(/\.[^/.]+$/, '') + '.jpg';
        }

        const photo = {
          uri: Platform.OS === 'ios'
            ? groupImageData.uri.replace('file://', '')
            : groupImageData.uri,
          type: groupImageData.type || 'image/jpeg',
          name: fileName,
        };
        // @ts-ignore
        formData.append(isCommunity ? 'community_pic' : 'group_pic', photo);
      }

      const headers = {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'multipart/form-data',
      };

      console.log('Creating', isCommunity ? 'community' : 'group', 'with name:', groupName);
      const endpoint = isCommunity ? apiEndPoints.COMMUNITY_CREATE : apiEndPoints.GROUP_CREATE;
      const response = await apiCall('POST', endpoint, formData, headers);

      if (response?.status === 201 || response?.status === 200) {
        // Force the check here to ensure it's correct
        const successMsg = isCommunity ? 'Community created successfully!' : 'Group created successfully!';
        showCustomAlertMessage('Success', successMsg, 'success');

        const chatRoom = response.data?.data || response.data;
        const roomId = chatRoom.id || chatRoom.room_id || chatRoom.room?.id;

        // @ts-ignore
        navigation.navigate('Chat', {
          contactName: chatRoom.name || groupName,
          roomId: roomId,
          contactId: roomId,
          isGroupChat: true,
          groupId: roomId,
          type: isCommunity ? 'community' : 'group',
          contactAvatar: chatRoom.image || groupImage,
          fromCreation: true,
        });
      } else {
        const errorMessage = response?.data?.message || `Failed to create ${isCommunity ? 'community' : 'group'}`;
        showCustomAlertMessage('Error', errorMessage, 'danger');
      }
    } catch (error) {
      console.error('Create group error:', error);
      showCustomAlertMessage('Error', `Something went wrong while creating ${isCommunity ? 'community' : 'group'}`, 'danger');
    } finally {
      setIsLoading(false);
    }
  }, [groupName, groupDescription, selectedMembers, userData, navigation, groupImage, groupImageData, isCommunity]);

  const memberCount = selectedMembers.length;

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
          <CreateGroupDetailsView
            selectedMembers={selectedMembers}
            groupName={groupName}
            groupDescription={groupDescription}
            groupImage={groupImage}
            onBack={handleBack}
            onGroupNameChange={handleGroupNameChange}
            onGroupDescriptionChange={handleDescriptionChange}
            onImageChange={handleImageChange}
            onCreateGroup={handleCreateGroup}
            memberCount={memberCount}
            keyboardHeight={keyboardHeight}
            insets={insets}
            renderFileUri={renderFileUri}
            isCommunity={isCommunity}
            isPrivate={isPrivate}
            onPrivacyToggle={() => setIsPrivate(!isPrivate)}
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

export default CreateGroupDetailsScreen;

