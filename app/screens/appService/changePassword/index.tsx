import React, { useContext, useState } from 'react';
import { View, StyleSheet, StatusBar, Keyboard } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ChangePasswordView from './components/ChangePasswordView';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserContext } from '../../../utils/UserContext';

const ChangePasswordScreen = ({ navigation }: any) => {
  const [isLoading, setIsLoading] = useState(false);
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { userData }: any = useContext(UserContext);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleToggleShowOldPassword = () => {
    setShowOldPassword(!showOldPassword);
  };

  const handleToggleShowNewPassword = () => {
    setShowNewPassword(!showNewPassword);
  };

  const handleToggleShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handleChangePassword = async (values: any) => {
    // Dismiss keyboard
    Keyboard.dismiss();
    setIsLoading(true);

    try {
      const payload = {
        email: userData?.data?.user?.email,
        old_password: values.oldPassword,
        new_password: values.newPassword,
        confirm_password: values.confirmPassword,
      };

      const headers = {
        'Authorization': `Bearer ${userData?.data?.tokens?.access}`
      };

      console.log('App Change Password Payload:', payload);
      console.log('App Change Password Headers:', headers);

      const response = await apiCall('POST', apiEndPoints.CHANGE_PASSWORD, payload, headers);

      if (response.status === 200 || response.status === 201) {
        showCustomAlertMessage(
          'Success',
          'Your password has been changed successfully',
          'success'
        );

        setTimeout(() => {
          navigation.goBack();
        }, 1500);
      } else {
        const errorMessage = response?.data?.message || 'Failed to change password.';
        showCustomAlertMessage('Error', errorMessage, 'danger');
      }

    } catch (error: any) {
      console.error('Change Password Error:', error);
      const errorMessage = error?.message || 'Failed to change password. Please try again.';
      showCustomAlertMessage('Error', errorMessage, 'danger');
    } finally {
      setIsLoading(false);
    }
  };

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
          <ChangePasswordView
            isLoading={isLoading}
            showOldPassword={showOldPassword}
            showNewPassword={showNewPassword}
            showConfirmPassword={showConfirmPassword}
            onBack={handleBack}
            onSubmit={handleChangePassword}
            onToggleShowOldPassword={handleToggleShowOldPassword}
            onToggleShowNewPassword={handleToggleShowNewPassword}
            onToggleShowConfirmPassword={handleToggleShowConfirmPassword}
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

export default ChangePasswordScreen;
