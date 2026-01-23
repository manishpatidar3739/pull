import React, { useState, useRef, useContext } from 'react';
import { View, StyleSheet, StatusBar, TextInput, Keyboard } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import VerifyEmailView from './components/VerifyEmailView';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { UserContext } from '../../../utils/UserContext';

const VerifyEmailScreen = ({ navigation, route }: any) => {
  const { userData }: any = useContext(UserContext);
  const { email = 'useremail@gmail.com' } = route?.params || {};
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);

  const inputRefs = useRef<(TextInput | null)[]>([]);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleChangeEmail = () => {
    navigation.goBack();
  };

  const handleOtpChange = (value: string, index: number) => {
    // Only allow numbers
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyCode = async () => {
    // Dismiss keyboard
    Keyboard.dismiss();

    const otpCode = otp.join('');

    if (otpCode.length !== 6) {
      showCustomAlertMessage('Error', 'Please enter complete OTP code', 'danger');
      return;
    }

    setIsLoading(true);

    try {
      const headers = {
        Authorization: `Bearer ${userData?.data?.tokens?.access}`,
      };

      const response = await apiCall(
        'POST',
        apiEndPoints.USER_VERIFY,
        {
          email: email,
          otp: otpCode
        },
        headers
      );

      if (response?.status === 200 || response?.status === 201) {
        // Step 2: Update the actual email address in the user's profile
        try {
          await apiCall(
            'PATCH',
            apiEndPoints.USER_PROFILE,
            { email: email },
            headers
          );

          /* showCustomAlertMessage(
            'Success',
            'Email verified and updated successfully',
            'success'
          ); */
        } catch (patchError: any) {
          console.log('Profile update error:', patchError);
          showCustomAlertMessage(
            'Warning',
            'OTP verified, but failed to update profile email. Please contact support.',
            'warning'
          );
        }

        // Reset and navigate back to settings
        setOtp(['', '', '', '', '', '']);

        setTimeout(() => {
          navigation.navigate('Settings');
        }, 1500);
      }
    } catch (error: any) {
      console.log('Verify OTP error:', error);
      showCustomAlertMessage(
        'Error',
        error?.message || 'Invalid OTP code. Please try again.',
        'danger'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${userData?.data?.tokens?.access}`,
      };

      const response = await apiCall(
        'POST',
        apiEndPoints.USER_SIGNUP,
        { email: email },
        headers
      );

      if (response?.status === 200 || response?.status === 201) {
        /* showCustomAlertMessage(
          'Success',
          'New verification code sent to your email',
          'success'
        ); */
      }
    } catch (error: any) {
      console.log('Resend OTP error:', error);
      showCustomAlertMessage(
        'Error',
        error?.message || 'Failed to resend code. Please try again.',
        'danger'
      );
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
          <VerifyEmailView
            email={email}
            otp={otp}
            isLoading={isLoading}
            inputRefs={inputRefs}
            onOtpChange={handleOtpChange}
            onKeyPress={handleKeyPress}
            onChangeEmail={handleChangeEmail}
            onResendCode={handleResendCode}
            onBack={handleBack}
            onSubmit={handleVerifyCode}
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

export default VerifyEmailScreen;

