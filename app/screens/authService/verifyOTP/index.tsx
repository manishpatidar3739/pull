import React, { useState, useEffect, useRef } from 'react';
import { SafeAreaView, StyleSheet, KeyboardAvoidingView, Platform, View, TouchableOpacity, Text, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import VerifyOTPForm from './components/VerifyOTPForm';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { BACK_GREY_ICON } from '../../../theme/constantImages';
import { apiCall } from '../../../utils/httpClient';
import API_ENDPOINTS from '../../../utils/apiEndPoints';

const VerifyOTPScreen = ({ navigation, route }: any) => {
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(0);
  const [canResend, setCanResend] = useState(true);
  const inputRefs = useRef<Array<any>>([]);
  const timerRef = useRef<any>(null);

  // Get email and type from route params
  const email = route?.params?.email || 'user@example.com';
  const type = route?.params?.type || 'reset_password'; // 'reset_password' or 'signup'

  useEffect(() => {
    // Cleanup timer on unmount
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const startTimer = () => {
    setTimer(60);
    setCanResend(false);

    timerRef.current = setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer <= 1) {
          if (timerRef.current) {
            clearInterval(timerRef.current);
          }
          setCanResend(true);
          return 0;
        }
        return prevTimer - 1;
      });
    }, 1000);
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

  const isOtpComplete = otp.every(digit => digit !== '');

  const handleVerifyOTP = async () => {
    const otpCode = otp.join('');

    try {
      setLoading(true);

      // Validate OTP
      if (!otpCode || otpCode.length !== 6) {
        showCustomAlertMessage('Validation Error', 'Please enter a valid 6-digit code', 'warning');
        return;
      }

      // API call for OTP verification
      if (type === 'reset_password') {
        const payload = {
          email: email,
          otp: otpCode,
        };

        const response = await apiCall('POST', API_ENDPOINTS.VERIFY_RESET_PASSWORD_OTP, payload);

        if (response.status === 200) {
          // showCustomAlertMessage('Success', 'OTP verified successfully!', 'success');
          // Navigate to change password screen
          navigation.navigate('ChangePassword', { email, otp: otpCode });
        } else {
          const errorMessage = response?.data?.error || response?.data?.message || 'Invalid verification code.';
          showCustomAlertMessage('Verification Failed', errorMessage, 'danger');
        }
      } else {
        // TODO: Implement API call for Signup OTP verification (type === 'signup')
        // Leaving existing mock/placeholder for now to avoid breaking other flows
        console.log('Verifying OTP for Signup (Mock):', otpCode, 'email:', email);

        // Simulate API call for signup for now (as user only requested reset password fix)
        setTimeout(() => {
          // showCustomAlertMessage('Success', 'OTP verified successfully!', 'success');
          navigation.navigate('BasicInformation', { email });
          setLoading(false);
        }, 1500);
        return;
      }

      setLoading(false);

    } catch (error: any) {
      console.error('OTP Verification Error:', error);
      const errorMessage = error?.message || 'Invalid verification code. Please try again.';
      showCustomAlertMessage('Verification Failed', errorMessage, 'danger');
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!canResend || loading) return;

    try {
      setLoading(true);

      // TODO: Implement API call to resend OTP
      console.log('Resending OTP to:', email);

      // Simulate API call
      setTimeout(() => {
        // showCustomAlertMessage('Success', 'Verification code sent to your email!', 'success');
        startTimer();
        setLoading(false);
      }, 1000);

    } catch (error: any) {
      console.error('Resend OTP Error:', error);
      showCustomAlertMessage('Error', 'Failed to resend code. Please try again.', 'danger');
      setLoading(false);
    }
  };

  const handleChangeEmail = () => {
    navigation.goBack();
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
          {/* Back Button */}
          <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
            <Image source={BACK_GREY_ICON} style={styles.backIconImage} />
          </TouchableOpacity>

          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardView}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
          >
            <VerifyOTPForm
              email={email}
              otp={otp}
              inputRefs={inputRefs}
              onOtpChange={handleOtpChange}
              onKeyPress={handleKeyPress}
              onVerify={handleVerifyOTP}
              onResendCode={handleResendCode}
              onChangeEmail={handleChangeEmail}
              loading={loading}
              canResend={canResend}
              timer={timer}
              isOtpComplete={isOtpComplete}
            />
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
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 24,
    zIndex: 10,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    color: '#B7C1CC',
    fontSize: 28,
    fontWeight: '400',
  },
  backIconImage: {
    width: 24,
    height: 24,
    tintColor: '#B7C1CC',
  },
  keyboardView: {
    flex: 1,
  },
});

export default VerifyOTPScreen;

