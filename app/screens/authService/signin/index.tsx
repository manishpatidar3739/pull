import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, KeyboardAvoidingView, Platform, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SignInForm from './components/SignInForm';
import { colors } from '../../../theme/colors';
import { useAuth } from '../../../contexts/Auth';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { apiCall } from '../../../utils/httpClient';
import API_ENDPOINTS from '../../../utils/apiEndPoints';

const SignInScreen = ({ navigation }: any) => {
  const { signIn } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (email: string, password: string) => {
    await signIn("@token");
   
    try {
      setLoading(true);

      // Validate inputs
      if (!email || !password) {
        showCustomAlertMessage('Validation Error', 'Please enter both email and password', 'warning');
        return;
      }

      // Prepare API payload
      const payload = {
        email: email.trim().toLowerCase(),
        password: password,
      };

      console.log('Signin Payload:', payload);

      // Make API call
      const response = await apiCall('POST', API_ENDPOINTS.USER_SIGNIN, payload, {
        'Content-Type': 'application/json',
      });

      console.log('Signin Response:', response);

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
          showCustomAlertMessage('Success', 'Signed in successfully!', 'success');

          // Navigation will be handled by auth context
          console.log('User signed in successfully');
        } else {
          showCustomAlertMessage('Error', 'Invalid response from server', 'danger');
        }
      } else {
        showCustomAlertMessage('Error', 'Invalid credentials', 'danger');
      }
    } catch (error: any) {
      console.error('Signin Error:', error);
      
      // Handle specific error messages
      const errorMessage = 
        error?.message || 
        error?.data?.message || 
        error?.data?.error || 
        'Failed to sign in. Please try again.';
      
      showCustomAlertMessage('Sign In Failed', errorMessage, 'danger');
    } finally {
      setLoading(false);
    }
  };

  const handleAppleSignIn = async () => {
    try {
      // Implement Apple Sign In
      showCustomAlertMessage('Info', 'Apple Sign In - Coming Soon', 'info');
    } catch (error: any) {
      showCustomAlertMessage('Error', error.message || 'Apple Sign In failed', 'danger');
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      // Implement Google Sign In
      showCustomAlertMessage('Info', 'Google Sign In - Coming Soon', 'info');
    } catch (error: any) {
      showCustomAlertMessage('Error', error.message || 'Google Sign In failed', 'danger');
    }
  };

  const handleForgotPassword = () => {
    navigation.navigate('ResetPassword');
  };

  const handleSignUp = () => {
    navigation.navigate('SignUp');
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
            <SignInForm
              onSignIn={handleSignIn}
              onAppleSignIn={handleAppleSignIn}
              onGoogleSignIn={handleGoogleSignIn}
              onForgotPassword={handleForgotPassword}
              onSignUp={handleSignUp}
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

export default SignInScreen;

