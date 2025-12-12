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
    setLoading(true);
    try {
      try {
        // Validate inputs
        if (!email || !password || !confirmPassword) {
          showCustomAlertMessage('Validation Error', 'Please fill all fields', 'warning');
          setLoading(false);
          return;
        }

        if (password !== confirmPassword) {
          showCustomAlertMessage('Validation Error', 'Passwords do not match', 'warning');
          setLoading(false);
          return;
        }

        let data = {
          "email": email,
        }
        const header = {
          'Content-Type': 'application/json',
        }
        try {
          const res = await apiCall('POST', API_ENDPOINTS.USER_SIGNUP, data, header);
          console.log("---res--", res)
          if (res.status == 200) {
            setLoading(false);
            const successMessage = res?.data?.message || 'Verification code sent to your email!';
            // showCustomAlertMessage('Success', successMessage, 'success'); // Removed as we want to show it on next screen
            navigation.navigate('OTPVerification', {
              email: email.trim().toLowerCase(),
              password: password,
              message: successMessage
            });
          } else {
            setLoading(false);
            const errorMessage = res?.data?.error || res?.data?.message || 'Signup failed';
            showCustomAlertMessage('Error', errorMessage, 'danger');
          };
        } catch (error: any) {
          setLoading(false);
          const errorMessage = error?.data?.error || error?.message || error?.data?.message || 'Signup failed';
          showCustomAlertMessage('Error', errorMessage, 'danger');
        }
      } catch (error: any) {
        setLoading(false);
      }
    } catch (error: any) {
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

