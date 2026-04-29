import React, { useState, useCallback, useEffect, useContext } from 'react';
import { View, StyleSheet, StatusBar, Platform, Keyboard } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EditCommunitySettingsView from './components/EditCommunitySettingsView';
import { UserContext } from '../../../utils/UserContext';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

const EditCommunitySettingsScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const insets = useSafeAreaInsets();
  const { userData }: any = useContext(UserContext);
  const [isLoading, setIsLoading] = useState(false);

  const routeParams = (route.params as any) || {};
  const { groupId, groupName: initialName, groupDescription: initialDescription, isPrivate: initialPrivate, onUpdate } = routeParams;

  const [groupName, setGroupName] = useState(initialName || '');
  const [groupDescription, setGroupDescription] = useState(initialDescription || '');
  const [isPrivate, setIsPrivate] = useState(initialPrivate || false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const keyboardWillShow = Keyboard.addListener(showEvent, (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });

    const keyboardWillHide = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });

    return () => {
      keyboardWillShow.remove();
      keyboardWillHide.remove();
    };
  }, []);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleUpdateSettings = useCallback(async () => {
    if (!groupName.trim()) {
      showCustomAlertMessage('Error', 'Please enter a community name', 'danger');
      return;
    }

    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      setIsLoading(true);
      const headers = {
        Authorization: `Bearer ${accessToken}`,
      };

      const payload = {
        name: groupName.trim(),
        description: groupDescription.trim(),
        is_private: isPrivate,
      };

      const endpoint = apiEndPoints.COMMUNITY_DETAILS(groupId);
      const response = await apiCall('PATCH', endpoint, payload, headers);

      if (response?.status === 200 || response?.status === 201) {
        showCustomAlertMessage('Success', 'Community settings updated successfully', 'success');
        onUpdate?.();
        navigation.goBack();
      } else {
        showCustomAlertMessage('Error', response?.data?.message || 'Failed to update settings', 'danger');
      }
    } catch (error) {
      console.error('Update community error:', error);
      showCustomAlertMessage('Error', 'Something went wrong while updating settings', 'danger');
    } finally {
      setIsLoading(false);
    }
  }, [groupName, groupDescription, isPrivate, groupId, userData, navigation, onUpdate]);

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
          <EditCommunitySettingsView
            groupName={groupName}
            groupDescription={groupDescription}
            isPrivate={isPrivate}
            onBack={handleBack}
            onGroupNameChange={setGroupName}
            onGroupDescriptionChange={setGroupDescription}
            onPrivacyToggle={() => setIsPrivate(!isPrivate)}
            onUpdateSettings={handleUpdateSettings}
            isLoading={isLoading}
            keyboardHeight={keyboardHeight}
            insets={insets}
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

export default EditCommunitySettingsScreen;
