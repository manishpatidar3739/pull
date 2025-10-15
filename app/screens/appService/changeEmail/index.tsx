import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, Keyboard } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ChangeEmailView from './components/ChangeEmailView';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

const ChangeEmailScreen = ({ navigation }: any) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleVerifyEmail = async (values: any) => {
    // Dismiss keyboard
    Keyboard.dismiss();
    
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise<void>((resolve) => {
        setTimeout(() => resolve(), 1500);
      });

      showCustomAlertMessage(
        'Success',
        'Verification code sent to your email',
        'success'
      );

      // Navigate to verify email screen
      setTimeout(() => {
        navigation.navigate('VerifyEmail', { email: values.email });
      }, 1000);
    } catch (error) {
      showCustomAlertMessage(
        'Error',
        'Failed to send verification code. Please try again.',
        'danger'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        locations={[0, 0.5, 1]}
        style={styles.gradient}
      >
        <View style={styles.safeArea}>
          <ChangeEmailView
            isLoading={isLoading}
            onBack={handleBack}
            onSubmit={handleVerifyEmail}
          />
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#022D5B',
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
});

export default ChangeEmailScreen;

