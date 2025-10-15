import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, KeyboardAvoidingView, Platform, View, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ResetPasswordForm from './components/ResetPasswordForm';

const ResetPasswordScreen = ({ navigation }: any) => {
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async (values: any) => {
    try {
      setLoading(true);
      console.log('Reset password for email:', values.email);

      // TODO: Implement reset password API call
      // For now, just navigate to VerifyOTP
      setTimeout(() => {
        setLoading(false);
        navigation.navigate('VerifyOTP', { 
          email: values.email,
          type: 'reset_password' 
        });
      }, 1500);
    } catch (error: any) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  const handleBackToSignIn = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#003565', '#000816', '#010916', '#091A09']}
        locations={[0, 0.3, 0.6, 1]}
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

