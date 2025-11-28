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

  const handleInputChange = (field: keyof CreatePullFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData(prev => ({ ...prev, options: newOptions }));
  };

  const handleAddOption = () => {
    if (formData.options.length < 4) {
      setFormData(prev => ({
        ...prev,
        options: [...prev.options, ''],
      }));
    }
  };

  const handleRemoveOption = (index: number) => {
    if (formData.options.length > 2) {
      const newOptions = formData.options.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, options: newOptions }));
    }
  };

  const handleCategoryToggle = (category: string) => {
    setFormData(prev => {
      const categories = prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category];
      return { ...prev, categories };
    });
  };

  const handleCategoryPickerClose = () => {
    setShowCategoryPicker(false);
  };

  const handleVisibilitySelect = (visibility: 'public' | 'friends' | 'anonymous') => {
    setFormData(prev => ({ ...prev, visibility }));
  };

  const handleSubmit = async () => {
    // Validation
    if (!formData.question.trim()) {
      showCustomAlertMessage('Error', 'Please enter your question', 'danger');
      return;
    }

    const validOptions = formData.options.filter(opt => opt.trim().length > 0);
    if (validOptions.length < 2) {
      showCustomAlertMessage('Error', 'Please add at least 2 poll options', 'danger');
      return;
    }

    if (!formData.visibility) {
      showCustomAlertMessage('Error', 'Please select who can see this poll', 'danger');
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
            onInputChange={handleInputChange}
            onOptionChange={handleOptionChange}
            onAddOption={handleAddOption}
            onRemoveOption={handleRemoveOption}
            onCategoryPress={() => setShowCategoryPicker(true)}
            onCategoryToggle={handleCategoryToggle}
            onCategoryPickerClose={handleCategoryPickerClose}
            onVisibilitySelect={handleVisibilitySelect}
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

