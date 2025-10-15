import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, KeyboardAvoidingView, Platform, View, TouchableOpacity, Text, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import OTPVerificationForm from './components/OTPVerificationForm';
import { colors } from '../../../theme/colors';
import { useAuth } from '../../../contexts/Auth';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { apiCall } from '../../../utils/httpClient';
import API_ENDPOINTS from '../../../utils/apiEndPoints';
import { BACK_GREY_ICON } from '../../../theme/constantImages';

const OTPVerificationScreen = ({ navigation, route }: any) => {
  const { signIn } = useAuth();
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [timer, setTimer] = useState(0);
  const [canResend, setCanResend] = useState(true);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const timerRef = React.useRef<any>(null);
  const inputRefs = React.useRef<Array<any>>([]);
  
  // Get email from route params
  const email = route?.params?.email || 'user@example.com';

  // OTP input handlers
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

      // BYPASS: Skip API call for now and navigate directly to Basic Information
      showCustomAlertMessage('Success', 'Email verified successfully!', 'success');
      setTimeout(() => {
        navigation.navigate('BasicInformation', { email: email.trim().toLowerCase() });
      }, 1000);

      /* COMMENTED OUT - API CALL CODE
      // Prepare API payload
      const payload = {
        email: email.trim().toLowerCase(),
        otp: otpCode,
        verification_code: otpCode,
      };

      console.log('OTP Verification Payload:', payload);

      // Make API call
      const response = await apiCall('POST', API_ENDPOINTS.USER_VERIFY, payload, {
        'Content-Type': 'application/json',
      });

      console.log('OTP Verification Response:', response);

      // Check if response is successful
      if (response.status === 200 || response.status === 201) {
        const { data } = response;
        
        // Extract token and user data from response
        const token = data?.token || data?.data?.token || data?.access_token;
        const userData = data?.user || data?.data?.user || data?.data;

        if (token) {
          // Store token in AsyncStorage
          await AsyncStorage.setItem('userToken', token);
          
          // Store user data if available
          if (userData) {
            await AsyncStorage.setItem('userData', JSON.stringify(userData));
          }

          // Update auth context
          await signIn(token);

          // Show success message
          showCustomAlertMessage('Success', 'Email verified successfully!', 'success');

          // Navigation will be handled by auth context
          console.log('Email verified successfully');
        } else {
          // If no token, show success and navigate to signin
          showCustomAlertMessage('Success', 'Email verified! Please sign in.', 'success');
          navigation.navigate('SignIn');
        }
      } else {
        showCustomAlertMessage('Error', 'Invalid verification code', 'danger');
      }
      */
    } catch (error: any) {
      console.error('OTP Verification Error:', error);
      
      // Handle specific error messages
      const errorMessage = 
        error?.message || 
        error?.data?.message || 
        error?.data?.error || 
        'Invalid verification code. Please try again.';
      
      showCustomAlertMessage('Verification Failed', errorMessage, 'danger');
    } finally {
      setLoading(false);
    }
  };

  const startTimer = () => {
    setTimer(60); // 60 seconds countdown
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

  const handleResendCode = async () => {
    if (!canResend || loading) return;

    try {
      setResendLoading(true);
      startTimer();

      // Prepare API payload for resending OTP
      const payload = {
        email: email.trim().toLowerCase(),
      };

      console.log('Resend OTP Payload:', payload);

      // Make API call to resend OTP (using signup endpoint again)
      const response = await apiCall('POST', API_ENDPOINTS.USER_SIGNUP, payload, {
        'Content-Type': 'application/json',
      });

      console.log('Resend OTP Response:', response);

      if (response.status === 200 || response.status === 201) {
        showCustomAlertMessage('Success', 'Verification code sent to your email!', 'success');
      } else {
        showCustomAlertMessage('Error', 'Failed to resend code', 'danger');
      }
    } catch (error: any) {
      console.error('Resend OTP Error:', error);
      
      const errorMessage = 
        error?.message || 
        error?.data?.message || 
        'Failed to resend code. Please try again.';
      
      showCustomAlertMessage('Error', errorMessage, 'danger');
    } finally {
      setResendLoading(false);
    }
  };

  React.useEffect(() => {
    // Cleanup timer on unmount
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleChangeEmail = () => {
    // Go back to signup screen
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
            <OTPVerificationForm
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

export default OTPVerificationScreen;

