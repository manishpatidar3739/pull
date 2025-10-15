import React, { useState } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ContactUsView from './components/ContactUsView';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

export interface ContactFormData {
  name: string;
  reason: string;
  message: string;
}

const ContactUsScreen = ({ navigation }: any) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    reason: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showReasonPicker, setShowReasonPicker] = useState(false);

  const reasons = [
    'General Inquiry',
    'Technical Support',
    'Bug Report',
    'Feature Request',
    'Account Issues',
    'Privacy Concerns',
    'Feedback',
    'Other',
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleReasonSelect = (reason: string) => {
    setFormData(prev => ({ ...prev, reason }));
    setShowReasonPicker(false);
  };

  const handleSend = async () => {
    // Validation
    if (!formData.name.trim()) {
      showCustomAlertMessage('Error', 'Please enter your name', 'danger');
      return;
    }

    if (!formData.reason) {
      showCustomAlertMessage('Error', 'Please select a reason', 'danger');
      return;
    }

    if (!formData.message.trim()) {
      showCustomAlertMessage('Error', 'Please enter a message', 'danger');
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise<void>((resolve) => {
        setTimeout(() => resolve(), 1500);
      });

      showCustomAlertMessage(
        'Success',
        'Your message has been sent successfully. We will get back to you soon.',
        'success'
      );

      // Reset form
      setFormData({ name: '', reason: '', message: '' });
      
      // Navigate back after a short delay
      setTimeout(() => {
        navigation.goBack();
      }, 2000);
    } catch (error) {
      showCustomAlertMessage(
        'Error',
        'Failed to send message. Please try again.',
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
          <ContactUsView
            formData={formData}
            isLoading={isLoading}
            showReasonPicker={showReasonPicker}
            reasons={reasons}
            onBack={handleBack}
            onInputChange={handleInputChange}
            onReasonPress={() => setShowReasonPicker(true)}
            onReasonSelect={handleReasonSelect}
            onReasonPickerClose={() => setShowReasonPicker(false)}
            onSend={handleSend}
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

export default ContactUsScreen;

