import React, { useState } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CreatePullView from './components/CreatePullView';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

export interface CreatePullFormData {
  question: string;
  options: string[];
  categories: string[];
  visibility: 'public' | 'friends' | 'anonymous' | '';
}

const CreatePullScreen = ({ navigation }: any) => {
  const [formData, setFormData] = useState<CreatePullFormData>({
    question: '',
    options: ['', ''],
    categories: [],
    visibility: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  const categories = [
    'General',
    'Work / Productivity',
    'Entertainment',
    'Education / Learning',
    'Lifestyle / Health',
    'Sports',
    'Technology',
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  // Category toggle is now handled in Formik within CreatePullView

  const handleCategoryPickerClose = () => {
    setShowCategoryPicker(false);
  };

  const handleSubmit = async (values: CreatePullFormData) => {
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise<void>((resolve) => {
        setTimeout(() => resolve(), 1500);
      });

      showCustomAlertMessage(
        'Success',
        'Your pull has been created successfully!',
        'success'
      );

      // Reset form and navigate back after a short delay
      setTimeout(() => {
        setFormData({
          question: '',
          options: ['', ''],
          categories: [],
          visibility: '',
        });
        navigation.goBack();
      }, 2000);
    } catch (error) {
      showCustomAlertMessage(
        'Error',
        'Failed to create pull. Please try again.',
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
          <CreatePullView
            formData={formData}
            isLoading={isLoading}
            showCategoryPicker={showCategoryPicker}
            categories={categories}
            onBack={handleBack}
            onCategoryPress={() => setShowCategoryPicker(true)}
            onCategoryPickerClose={handleCategoryPickerClose}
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

export default CreatePullScreen;

