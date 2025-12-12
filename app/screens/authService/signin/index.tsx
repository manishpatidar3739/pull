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
    setLoading(true);
    try {
      try {
        let data = {
          "email": email,
          "password": password,
        }
        const header = {
          'Content-Type': 'application/json',
        }
        try {
          const res = await apiCall('POST', API_ENDPOINTS.USER_SIGNIN, data, header);
          console.log("---res--", res)
          if (res.status == 200) {
            setLoading(false);
            console.log("---res.data--", JSON.stringify(res.data, null, 2));
            const token = res?.data?.access_token || res?.data?.token || res?.data?.access || res?.data?.data?.token || res?.data?.data?.access_token || res?.data?.key;

            const handleDeviceTokenAPI = async (token: any) => {
              // TODO: Implement device token API
              console.log('Device token API called with:', token);
            };

            // Mock helper for snippet compatibility
            const setUserData = async (data: any) => {
              console.log('Set user data:', data);
            }

            if (token) {
              handleDeviceTokenAPI(token);
              await AsyncStorage.setItem('userToken', JSON.stringify(token));
              await AsyncStorage.setItem('userData', JSON.stringify(res));
              await setUserData(res);
              await signIn(token)
              showCustomAlertMessage('Success', 'User LoggedIn Successfully', 'success');
            } else {
              // Fallback if token is missing
              showCustomAlertMessage('Error', 'Login failed: No access token received', 'danger');
            }
          } else {
            setLoading(false);
            const errorMessage = res?.data?.message || 'Login failed';
            showCustomAlertMessage('Error', errorMessage, 'danger');
          };
        } catch (error: any) {
          setLoading(false);
          // showCustomAlertMessage('Error', error?.message, 'danger');
          const errorMessage = error?.data?.error || error?.message || error?.data?.message || 'Login failed';
          showCustomAlertMessage('Error', errorMessage, 'danger');
        }
      } catch (error: any) {
        setLoading(false);
      }
    } catch (error: any) {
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

