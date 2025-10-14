import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import SignInForm from './components/SignInForm';
import { colors } from '../../../theme/colors';
import { useAuth } from '../../../contexts/Auth';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

const SignInScreen = ({ navigation }: any) => {
  const { signIn } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (email: string, password: string) => {
    try {
      setLoading(true);
      // Replace with actual API call
      await signIn('dummy-token');
      showCustomAlertMessage('Success', 'Signed in successfully', 'success');
    } catch (error: any) {
      showCustomAlertMessage('Error', error.message || 'Failed to sign in', 'danger');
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
    // navigation.navigate('ForgotPassword');
    showCustomAlertMessage('Info', 'Forgot Password - Coming Soon', 'info');
  };

  const handleSignUp = () => {
    // navigation.navigate('SignUp');
    showCustomAlertMessage('Info', 'Sign Up - Coming Soon', 'info');
  };

  return (
    <SafeAreaView style={styles.container}>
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
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a2332',
  },
  keyboardView: {
    flex: 1,
  },
});

export default SignInScreen;

