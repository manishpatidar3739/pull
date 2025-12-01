import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CreateGroupDetailsView, { SelectedMember } from './components/CreateGroupDetailsView';
import { useNavigation, useRoute } from '@react-navigation/native';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

const CreateGroupDetailsScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  
  // Get selected members from route params
  const routeParams = (route.params as any) || {};
  const selectedMembers: SelectedMember[] = routeParams.selectedMembers || [];

  const [groupName, setGroupName] = useState('');
  const [groupImage, setGroupImage] = useState<string | null>(null);
  const [groupImageData, setGroupImageData] = useState<any>(null);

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

