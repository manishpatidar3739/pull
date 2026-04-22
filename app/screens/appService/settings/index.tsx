import React, { useState, useContext } from 'react';
import { View, StyleSheet, StatusBar, Linking } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import SettingsView from './components/SettingsView';
import DeleteAccountModal from './components/DeleteAccountModal';
import {
  SETTINGS_KEY_ICON,
  SETTINGS_MAIL_ICON,
  SETTINGS_ADMIN_ICON,
  SETTINGS_NOTIFICATION_ICON,
  SETTINGS_TERMS_ICON,
  SETTINGS_PRIVACY_ICON,
  SETTINGS_DELETE_ICON,
  SIDEBAR_CONTACTUS_ICON,
}
  from '../../../theme/constantImages';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { UserContext } from '../../../utils/UserContext';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { useAuthSignOut } from '../../../utils/useAuthSignOut';

export interface SettingItem {
  id: string;
  title: string;
  icon: any;
  onPress: () => void;
  isDanger?: boolean;
}

const SettingsScreen = ({ navigation, route }: any) => {
  const { userData } = useContext(UserContext);
  const signOut = useAuthSignOut();
  const { from = 'Feed' } = route?.params || {};
  const [deleteAccountModalVisible, setDeleteAccountModalVisible] = useState(false);
  const [deleteAccountIsChecked, setDeleteAccountIsChecked] = useState(false);

  const handleBack = () => {
    navigation.navigate("MainTabs", { screen: from });
  };

  const handleChangePassword = () => {
    console.log('Navigate to Change Password');
    navigation.navigate('ChangePasswordApp');
  };

  const handleChangeEmail = () => {
    console.log('Navigate to Change Email');
    navigation.navigate('ChangeEmail');
  };

  const handleParentalControl = () => {
    console.log('Navigate to Parental Control');
    // navigation.navigate('ParentalControl');
  };

  const handleNotificationSetting = () => {
    console.log('Navigate to Notification Setting');
    navigation.navigate('NotificationSettings');
  };

  const handleTermsCondition = () => {
    console.log('Navigate to Terms & Condition');
    navigation.navigate('TermsCondition');
  };

  const handlePrivacyPolicy = () => {
    console.log('Navigate to Privacy Policy');
    Linking.openURL('https://www.pullapp.net/privacy-policy');
  };

  const handleContactUs = () => {
    console.log('Navigate to Contact Us');
    Linking.openURL('https://www.pullapp.net/contact');
  };

  const handleDeleteAccount = () => {
    setDeleteAccountModalVisible(true);
  };

  const handleCloseDeleteAccountModal = () => {
    setDeleteAccountModalVisible(false);
    setDeleteAccountIsChecked(false);
  };

  const handleToggleDeleteAccountCheck = () => {
    setDeleteAccountIsChecked(!deleteAccountIsChecked);
  };

  const handleConfirmDeleteAccount = async () => {
    if (!userData?.data?.tokens?.access) {
      showCustomAlertMessage('Error', 'Authentication required', 'danger');
      return;
    }

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('DELETE', apiEndPoints.DELETE_ACCOUNT, null, headers);

      if (response?.status === 200 || response?.status === 204) {
        setDeleteAccountModalVisible(false);
        setDeleteAccountIsChecked(false);
        showCustomAlertMessage('Success', 'Account deleted successfully', 'success');

        // Sign out the user after successful deletion
        setTimeout(() => {
          signOut();
        }, 1500);
      } else {
        showCustomAlertMessage('Error', 'Failed to delete account. Please try again.', 'danger');
      }
    } catch (error) {
      console.error('Delete account error:', error);
      showCustomAlertMessage('Error', 'An error occurred while deleting account', 'danger');
    }
  };

  const settingsItems: SettingItem[] = [
    {
      id: '1',
      title: 'Change Password',
      icon: SETTINGS_KEY_ICON,
      onPress: handleChangePassword,
    },
    {
      id: '2',
      title: 'Change Email',
      icon: SETTINGS_MAIL_ICON,
      onPress: handleChangeEmail,
    },
    // {
    //   id: '3',
    //   title: 'Parental Control compatibility',
    //   icon: SETTINGS_ADMIN_ICON,
    //   onPress: handleParentalControl,
    // },
    {
      id: '4',
      title: 'Notification Setting',
      icon: SETTINGS_NOTIFICATION_ICON,
      onPress: handleNotificationSetting,
    },
    {
      id: '5',
      title: 'Terms & Condition',
      icon: SETTINGS_TERMS_ICON,
      onPress: handleTermsCondition,
    },
    {
      id: '6',
      title: 'Privacy Policy',
      icon: SETTINGS_PRIVACY_ICON,
      onPress: handlePrivacyPolicy,
    },
    {
      id: '8', // id 7 is used below
      title: 'Contact Us',
      icon: SIDEBAR_CONTACTUS_ICON,
      onPress: handleContactUs,
    },
    {
      id: '7',
      title: 'Delete Account',
      icon: SETTINGS_DELETE_ICON,
      onPress: handleDeleteAccount,
      isDanger: true,
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        locations={[0, 0.5, 1]}
        style={styles.gradient}
      >
        <View style={styles.safeArea}>
          <SettingsView
            settingsItems={settingsItems}
            onBack={handleBack}
          />
        </View>
      </LinearGradient>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        visible={deleteAccountModalVisible}
        isChecked={deleteAccountIsChecked}
        onClose={handleCloseDeleteAccountModal}
        onConfirm={handleConfirmDeleteAccount}
        onToggleCheck={handleToggleDeleteAccountCheck}
      />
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

export default SettingsScreen;

