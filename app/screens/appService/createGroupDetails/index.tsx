import React, { useState, useCallback, useEffect } from 'react';
import { View, StyleSheet, StatusBar, Platform, Keyboard, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CreateGroupDetailsView, { SelectedMember } from './components/CreateGroupDetailsView';
import { useNavigation, useRoute } from '@react-navigation/native';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ADD_A_PHOTO_ICON } from '../../../theme/constantImages';
import { styles as viewStyles } from './components/styles';

const CreateGroupDetailsScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const insets = useSafeAreaInsets();
  
  // Get selected members from route params
  const routeParams = (route.params as any) || {};
  const selectedMembers: SelectedMember[] = routeParams.selectedMembers || [];

  const [groupName, setGroupName] = useState('');
  const [groupImage, setGroupImage] = useState<string | null>(null);
  const [groupImageData, setGroupImageData] = useState<any>(null);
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

  const handleImageChange = useCallback((source: any) => {
    setGroupImage(source.uri);
    setGroupImageData(source);
  }, []);

  const handleCreateGroup = useCallback(() => {
    if (!groupName.trim()) {
      showCustomAlertMessage('Error', 'Please enter a group name', 'danger');
      return;
    }

    console.log('Creating group:', {
      name: groupName,
      members: selectedMembers,
      image: groupImage,
    });

    // TODO: Implement API call to create group
    showCustomAlertMessage('Success', 'Group created successfully!', 'success');
    
    // Navigate back to previous screen after successful creation
    // @ts-ignore
    navigation.navigate('MainTabs');
  }, [groupName, selectedMembers, groupImage, navigation]);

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
            groupImage={groupImage}
            onBack={handleBack}
            onGroupNameChange={handleGroupNameChange}
            onImageChange={handleImageChange}
            onCreateGroup={handleCreateGroup}
            memberCount={memberCount}
            keyboardHeight={keyboardHeight}
            insets={insets}
            renderFileUri={renderFileUri}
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

