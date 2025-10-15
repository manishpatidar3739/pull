import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar, Platform, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ProfileView from './components/ProfileView';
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
    <View style={styles.container}>
      <LinearGradient
        colors={['#003565', '#000816', '#010916', '#091A09']}
        locations={[0, 0.3, 0.6, 1]}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea}>
          <StatusBar barStyle="light-content" backgroundColor="#003565" translucent />
          <ProfileView onLogout={handleLogout} />
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
});

export default ProfileScreen;
