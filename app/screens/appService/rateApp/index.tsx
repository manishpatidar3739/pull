import React, { useState } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import RateAppView, { RateFormData } from './components/RateAppView';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { useContext } from 'react';
import { UserContext } from '../../../utils/UserContext';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';

const RateAppScreen = ({ navigation }: any) => {
  const [formData, setFormData] = useState<RateFormData>({
    stars: 0,
    feedback: '',
  });
  const { userData }: any = useContext(UserContext);
  const [isLoading, setIsLoading] = useState(false);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleInputChange = (field: keyof RateFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRatingPress = (rating: number) => {
    setFormData(prev => ({ ...prev, stars: rating }));
  };

  const handleSubmit = async () => {
    // Validation
    if (formData.stars === 0) {
      showCustomAlertMessage('Error', 'Please select a star rating', 'danger');
      return;
    }

    if (!formData.feedback.trim()) {
      showCustomAlertMessage('Error', 'Please provide your feedback', 'danger');
      return;
    }

    setIsLoading(true);

    try {
      const accessToken = userData?.data?.tokens?.access;
      if (!accessToken) {
        showCustomAlertMessage('Error', 'Session expired. Please login again.', 'danger');
        return;
      }

      const headers = { Authorization: `Bearer ${accessToken}` };
      const payload = {
        stars: formData.stars,
        feedback: formData.feedback.trim()
      };

      const response = await apiCall('POST', apiEndPoints.RATE_APP, payload, headers);

      if (response?.status === 200 || response?.status === 201) {
        showCustomAlertMessage(
          'Success',
          'Thank you for your feedback!',
          'success'
        );

        // Reset form
        setFormData({ stars: 0, feedback: '' });

        // Navigate back after a short delay
        setTimeout(() => {
          navigation.goBack();
        }, 2000);
      } else {
        showCustomAlertMessage(
          'Error',
          response?.data?.message || 'Failed to submit rating. Please try again.',
          'danger'
        );
      }
    } catch (error: any) {
      showCustomAlertMessage(
        'Error',
        error.message || 'Failed to submit rating. Please try again.',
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
          <RateAppView
            formData={formData}
            isLoading={isLoading}
            onBack={handleBack}
            onRatingPress={handleRatingPress}
            onInputChange={handleInputChange}
            onSubmit={handleSubmit}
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

export default RateAppScreen;
