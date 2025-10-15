import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, KeyboardAvoidingView, Platform, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SignUpForm from './components/SignUpForm';
import { colors } from '../../../theme/colors';
import { useAuth } from '../../../contexts/Auth';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { apiCall } from '../../../utils/httpClient';
import API_ENDPOINTS from '../../../utils/apiEndPoints';

const SignUpScreen = ({ navigation }: any) => {
  const { signIn } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (email: string, password: string, confirmPassword: string) => {
    try {
      setLoading(true);

      // Validate inputs
      if (!email || !password || !confirmPassword) {
        showCustomAlertMessage('Validation Error', 'Please fill all fields', 'warning');
        return;
      }

      // Check if passwords match
      if (password !== confirmPassword) {
        showCustomAlertMessage('Validation Error', 'Passwords do not match', 'warning');
        return;
      }

      // BYPASS: Skip API call for now and navigate directly to OTP verification
      showCustomAlertMessage('Success', 'Verification code sent to your email!', 'success');
      navigation.navigate('OTPVerification', { email: email.trim().toLowerCase() });

      /* COMMENTED OUT - API CALL CODE
      // Prepare API payload
      const payload = {
        email: email.trim().toLowerCase(),
        password: password,
        confirm_password: confirmPassword,
      };

      console.log('SignUp Payload:', payload);

      // Make API call
      const response = await apiCall('POST', API_ENDPOINTS.USER_SIGNUP, payload, {
        'Content-Type': 'application/json',
      });

      console.log('SignUp Response:', response);

      // Check if response is successful
      if (response.status === 200 || response.status === 201) {
        const { data } = response;
        
        // Check if OTP verification is required
        const requiresVerification = data?.requires_verification || data?.data?.requires_verification;
        
        if (requiresVerification || !data?.token) {
          // Navigate to OTP verification screen
          showCustomAlertMessage('Success', 'Verification code sent to your email!', 'success');
          navigation.navigate('OTPVerification', { email: email.trim().toLowerCase() });
        } else {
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
            showCustomAlertMessage('Success', 'Account created successfully!', 'success');

            // Navigation will be handled by auth context
            console.log('User signed up successfully');
          } else {
            // If no token, show success and navigate to OTP verification
            showCustomAlertMessage('Success', 'Account created! Please verify your email.', 'success');
            navigation.navigate('OTPVerification', { email: email.trim().toLowerCase() });
          }
        }
      } else {
        showCustomAlertMessage('Error', 'Failed to create account', 'danger');
      }
      */
    } catch (error: any) {
      console.error('SignUp Error:', error);
      
      // Handle specific error messages
      const errorMessage = 
        error?.message || 
        error?.data?.message || 
        error?.data?.error || 
        'Failed to create account. Please try again.';
      
      showCustomAlertMessage('Sign Up Failed', errorMessage, 'danger');
    } finally {
      setLoading(false);
    }
  };

  const handleBackToSignIn = () => {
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
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardView}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
          >
            <SignUpForm
              onSignUp={handleSignUp}
              onBackToSignIn={handleBackToSignIn}
              loading={loading}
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
  keyboardView: {
    flex: 1,
  },
});

export default SignUpScreen;

