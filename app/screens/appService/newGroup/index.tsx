import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar, Text, TouchableOpacity, Image, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets, SafeAreaView } from 'react-native-safe-area-context';
import NewGroupView, { Contact } from './components/NewGroupView';
import GradientButton from '../../../components/GradientButton';
import { useNavigation } from '@react-navigation/native';
import { USER_AVATAR_ICON } from '../../../theme/constantImages';
import { styles as newGroupStyles } from './components/styles';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { moderateScale, verticalScale, scale } from '../../../utils/scale';

const NewGroupScreen: React.FC = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: '1',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'user1',
      isSelected: false,
    },
    {
      id: '2',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'user2',
      isSelected: false,
    },
    {
      id: '3',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'user3',
      isSelected: false,
    },
    {
      id: '4',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'user4',
      isSelected: false,
    },
    {
      id: '5',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'user5',
      isSelected: false,
    },
    {
      id: '6',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'user6',
      isSelected: false,
    },
    {
      id: '7',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'user7',
      isSelected: false,
    },
    {
      id: '8',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'user8',
      isSelected: false,
    },
    {
      id: '9',
      name: 'Jhon Edwert',
      bio: '🥰🥰🥰 Fall in Love',
      avatar: 'user9',
      isSelected: false,
    },
  ]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleSearchPress = useCallback(() => {
    console.log('Search pressed');
    // Implement search functionality
  }, []);

  const handleContactToggle = useCallback((contactId: string) => {
    setContacts((prev) => {
      if (!prev || !Array.isArray(prev)) return [];
      return prev.map((contact) =>
        contact.id === contactId
          ? { ...contact, isSelected: !contact.isSelected }
          : contact
      );
    });
  }, []);

  const handleSelectMembers = useCallback(() => {
    if (!contacts || !Array.isArray(contacts)) {
      showCustomAlertMessage('Error', 'No contacts available', 'danger');
      return;
    }
    const selectedContacts = (contacts || []).filter(c => c.isSelected);
    
    if (selectedContacts.length === 0) {
      showCustomAlertMessage('Error', 'Please select at least one member', 'danger');
      return;
    }

    // Map selected contacts to SelectedMember format
    const selectedMembers = selectedContacts.map((contact) => ({
      id: contact.id,
      name: contact.name,
      avatar: contact.avatar,
    }));

    // Navigate to CreateGroupDetails screen with selected members
    // @ts-ignore
    navigation.navigate('CreateGroupDetails', { selectedMembers });
  }, [contacts, navigation]);

  // Render Functions
  const renderContactItem = useCallback(({ item }: { item: Contact }) => {
    return (
      <View style={newGroupStyles.contactItem}>
        <TouchableOpacity 
          style={newGroupStyles.contactInfo}
          onPress={() => handleContactToggle(item.id)}
          activeOpacity={0.7}
        >
          <View style={newGroupStyles.avatarContainer}>
            <Image
              source={USER_AVATAR_ICON}
              style={newGroupStyles.avatar}
              resizeMode="cover"
            />
          </View>
          <View style={newGroupStyles.textContainer}>
            <Text style={newGroupStyles.name}>{item.name}</Text>
            <Text style={newGroupStyles.bio} numberOfLines={2}>{item.bio}</Text>
          </View>
        </TouchableOpacity>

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
      </View>
    );
  }, [handleContactToggle]);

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
            onBack={handleBack}
            onSearchPress={handleSearchPress}
            onContactToggle={handleContactToggle}
            onSelectMembers={handleSelectMembers}
            renderContactItem={renderContactItem}
            selectedCount={contacts.filter(c => c.isSelected).length}
          />
        </View>
      </LinearGradient>
      
      {/* Select Members Button - Positioned at absolute bottom of screen */}
      {contacts.filter(c => c.isSelected).length > 0 && (
        <View style={styles.buttonContainerWrapper} pointerEvents="box-none">
          <LinearGradient
            colors={['#0C0E16', '#0B1316', 'rgba(10, 26, 9, 0.4)', '#0A0E16']}
            start={{ x: 0, y: 1 }}
            end={{ x: 0, y: 0 }}
            locations={[0, 0.3, 0.7, 1]}
            style={styles.buttonContainer}
            pointerEvents="box-none"
          >
            <SafeAreaView edges={['bottom']} style={styles.buttonSafeArea}>
              <View style={styles.buttonWrapper}>
                <GradientButton
                  title="Select Members"
                  onPress={handleSelectMembers}
                  disabled={false}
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

