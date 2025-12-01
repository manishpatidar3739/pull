import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import GroupInfoView, { GroupMember } from './components/GroupInfoView';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

const GroupInfoScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const routeParams = (route.params as any) || {};
  
  const groupName = routeParams.groupName || 'Weekend Vibes';
  const groupStatus = routeParams.groupStatus || '🥰🥰🥰 Sunday Funday';
  const groupAvatar = routeParams.groupAvatar || null;
  const groupId = routeParams.groupId || '';

  // Mock members data - replace with actual API call
  const [members] = useState<GroupMember[]>([
    {
      id: '1',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
      isAdmin: true,
    },
    {
      id: '2',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
      postsDisabled: true,
    },
    {
      id: '3',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '4',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '5',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '6',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '7',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '8',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '9',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '10',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '11',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '12',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '13',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '14',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '15',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '16',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '17',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '18',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '19',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '20',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '21',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '22',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '23',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
    {
      id: '24',
      name: 'Jhon Edwert',
      status: '🥰🥰🥰 Fall in Love',
      avatar: null,
    },
  ]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleMenuPress = useCallback(() => {
    console.log('Menu pressed');
    // TODO: Show group info menu options
    showCustomAlertMessage('Info', 'Group menu options coming soon', 'info');
  }, []);

  const handleMemberPress = useCallback((member: GroupMember) => {
    console.log('Member pressed:', member.id);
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

