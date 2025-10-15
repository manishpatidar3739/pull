import React, { useState } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ReportIssueView from './components/ReportIssueView';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

export interface ReportFormData {
  category: string;
  description: string;
}

const ReportIssueScreen = ({ navigation }: any) => {
  const [formData, setFormData] = useState<ReportFormData>({
    category: '',
    description: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  const categories = [
    'Profanity',
    'Sexual content',
    'Harrassment',
    'Spam',
    'Other',
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  const handleInputChange = (field: keyof ReportFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCategorySelect = (category: string) => {
    setFormData(prev => ({ ...prev, category }));
    setShowCategoryPicker(false);
  };

  const handleSubmit = async () => {
    // Validation
    if (!formData.category) {
      showCustomAlertMessage('Error', 'Please select a category', 'danger');
      return;
    }

    if (!formData.description.trim()) {
      showCustomAlertMessage('Error', 'Please describe the issue', 'danger');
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
        'Your issue has been reported successfully. We will look into it soon.',
        'success'
      );

      // Reset form
      setFormData({ category: '', description: '' });
      
      // Navigate back after a short delay
      setTimeout(() => {
        navigation.goBack();
      }, 2000);
    } catch (error) {
      showCustomAlertMessage(
        'Error',
        'Failed to submit report. Please try again.',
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
          <ReportIssueView
            formData={formData}
            isLoading={isLoading}
            showCategoryPicker={showCategoryPicker}
            categories={categories}
            onBack={handleBack}
            onInputChange={handleInputChange}
            onCategoryPress={() => setShowCategoryPicker(true)}
            onCategorySelect={handleCategorySelect}
            onCategoryPickerClose={() => setShowCategoryPicker(false)}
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

export default ReportIssueScreen;

