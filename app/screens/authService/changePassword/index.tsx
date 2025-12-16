import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, KeyboardAvoidingView, Platform, View, ScrollView, TouchableOpacity, Text, Image, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ChangePasswordForm from './components/ChangePasswordForm';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { BACK_GREY_ICON } from '../../../theme/constantImages';
import { moderateScale } from '../../../utils/scale';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';

const ChangePasswordScreen = ({ navigation, route }: any) => {
  const [loading, setLoading] = useState(false);

  // Get email from route params if needed for API call
  const email = route?.params?.email || '';

  const handleChangePassword = async (values: any) => {
    try {
      setLoading(true);
      // Get OTP from route params
      const otp = route?.params?.otp || '';

      if (!otp) {
        showCustomAlertMessage('Error', 'Invalid verification code.', 'danger');
        setLoading(false);
        return;
      }

      const payload = {
        email: email,
        otp: otp,
        new_password: values.password,
        confirm_password: values.confirmPassword,
      };

      console.log('Change Password Payload:', payload);

      const response = await apiCall('POST', apiEndPoints.CHANGE_PASSWORD_VERIFY, payload);

      console.log('Change Password Response:', response.data);

      if (response.status === 200 || response.status === 201) {
        console.log('--- ENTERING SUCCESS BLOCK ---');
        showCustomAlertMessage('Success', 'Password changed successfully!', 'success');

        // Navigate to Sign In screen
        setTimeout(() => {
          navigation.navigate('SignIn');
        }, 1000);
      } else {
        showCustomAlertMessage('Error', 'Failed to change password. Please try again.', 'danger');
      }

      setLoading(false);
    } catch (error: any) {
      console.error('Error:', error);
      const errorMessage = error?.message || 'Failed to change password. Please try again.';
      showCustomAlertMessage('Error', errorMessage, 'danger');
      setLoading(false);
    }
  };

  const handleBackToSignIn = () => {
    navigation.navigate('SignIn');
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        locations={[0, 0.5, 1]}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={handleGoBack} style={styles.headerBackButton}>
              <Image source={BACK_GREY_ICON} style={styles.headerBackIconImage} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Change Password</Text>
            <View style={styles.headerSpacer} />
          </View>

          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardView}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
          >
            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              <ChangePasswordForm
                onSubmit={handleChangePassword}
                onBackToSignIn={handleBackToSignIn}
                loading={loading}
              />
            </ScrollView>
          </KeyboardAvoidingView>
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
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: Platform.OS === 'android' ? 12 : 16,
    paddingTop: Platform.OS === 'android' ? 16 : 20,
  },
  headerBackButton: {
    width: Platform.OS === 'android' ? 44 : 40,
    height: Platform.OS === 'android' ? 44 : 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerBackIcon: {
    color: '#B7C1CC',
    fontSize: 24,
    fontWeight: '400',
  },
  headerBackIconImage: {
    width: Platform.OS === 'android' ? 22 : 24,
    height: Platform.OS === 'android' ? 22 : 24,
    tintColor: '#B7C1CC',
  },
  headerTitle: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: '#FFFFFF',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: Platform.OS === 'android' ? 12 : 16,
  },
  headerSpacer: {
    width: Platform.OS === 'android' ? 44 : 40,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: Platform.OS === 'android' ? 20 : 40,
  },
});

export default ChangePasswordScreen;

