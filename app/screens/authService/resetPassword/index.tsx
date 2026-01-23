import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, KeyboardAvoidingView, Platform, View, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ResetPasswordForm from './components/ResetPasswordForm';
import { apiCall } from '../../../utils/httpClient';
import API_ENDPOINTS from '../../../utils/apiEndPoints';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

const ResetPasswordScreen = ({ navigation }: any) => {
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async (values: any) => {
    setLoading(true);
    try {
      try {
        const { email } = values;

        let data = {
          "email": email,
        }
        const header = {
          'Content-Type': 'application/json',
        }
        try {
          // Note: Using FORGOT_PASSWORD endpoint which maps to 'users/auth/forgot-password/'
          const res = await apiCall('POST', API_ENDPOINTS.FORGOT_PASSWORD, data, header);
          console.log("---res--", res)
          if (res.status == 200) {
            setLoading(false);
            // showCustomAlertMessage('Success', 'OTP sent to your email!', 'success');
            navigation.navigate('VerifyOTP', {
              email: email,
              type: 'reset_password'
            });
          } else {
            setLoading(false);
            const errorMessage = res?.data?.error || res?.data?.message || 'Failed to send OTP';
            showCustomAlertMessage('Error', errorMessage, 'danger');
          };
        } catch (error: any) {
          setLoading(false);
          const errorMessage = error?.data?.error || error?.message || error?.data?.message || 'Failed to send OTP';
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
            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              <ResetPasswordForm
                onSubmit={handleResetPassword}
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
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
});

export default ResetPasswordScreen;

