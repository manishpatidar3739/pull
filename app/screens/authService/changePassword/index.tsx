import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, KeyboardAvoidingView, Platform, View, ScrollView, TouchableOpacity, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ChangePasswordForm from './components/ChangePasswordForm';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

const ChangePasswordScreen = ({ navigation, route }: any) => {
  const [loading, setLoading] = useState(false);

  // Get email from route params if needed for API call
  const email = route?.params?.email || '';

  const handleChangePassword = async (values: any) => {
    try {
      setLoading(true);
      console.log('Changing password for email:', email);
      console.log('New password:', values.password);

      // TODO: Implement change password API call
      // Simulate API call
      setTimeout(() => {
        showCustomAlertMessage('Success', 'Password changed successfully!', 'success');
        
        // Navigate to Sign In screen
        setTimeout(() => {
          navigation.navigate('SignIn');
        }, 1000);
        
        setLoading(false);
      }, 1500);
    } catch (error: any) {
      console.error('Error:', error);
      showCustomAlertMessage('Error', 'Failed to change password. Please try again.', 'danger');
      setLoading(false);
    }
  };

  const handleBackToSignIn = () => {
    navigation.navigate('SignIn');
  };

  const handleGoBack = () => {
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
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={handleGoBack} style={styles.headerBackButton}>
              <Text style={styles.headerBackIcon}>←</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Change Password</Text>
            <View style={styles.headerSpacer} />
          </View>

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
              <ChangePasswordForm
                onSubmit={handleChangePassword}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 20,
  },
  headerBackButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerBackIcon: {
    color: '#B7C1CC',
    fontSize: 24,
    fontWeight: '400',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  headerSpacer: {
    width: 40,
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

export default ChangePasswordScreen;

