import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import ProfileView from './components/ProfileView';
import Header from '../../../components/Header';
import { colors } from '../../../theme/colors';
import { useAuth } from '../../../contexts/Auth';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

const ProfileScreen = ({ navigation }: any) => {
  const { signOut } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
      showCustomAlertMessage('Success', 'Logged out successfully', 'success');
    } catch (error: any) {
      showCustomAlertMessage('Error', error.message || 'Failed to logout', 'danger');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Profile" showBackButton={false} />
      <ProfileView onLogout={handleLogout} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.commonThemeColor,
  },
});

export default ProfileScreen;

