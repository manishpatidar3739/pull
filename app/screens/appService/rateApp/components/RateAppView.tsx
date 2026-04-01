import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Platform,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BACK_GREY_ICON, STAR_FILLED, STAR_OUTLINE } from '../../../../theme/constantImages';
import GradientButton from '../../../../components/GradientButton';
export interface RateFormData {
  stars: number;
  feedback: string;
}

import { styles } from './styles';

interface RateAppViewProps {
  formData: RateFormData;
  isLoading: boolean;
  onBack: () => void;
  onRatingPress: (rating: number) => void;
  onInputChange: (field: keyof RateFormData, value: string | number) => void;
  onSubmit: () => void;
}

const RateAppView: React.FC<RateAppViewProps> = ({
  formData,
  isLoading,
  onBack,
  onRatingPress,
  onInputChange,
  onSubmit,
}) => {
  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <TouchableOpacity
          key={i}
          style={styles.starButton}
          onPress={() => onRatingPress(i)}
          disabled={isLoading}
          activeOpacity={0.7}
        >
          <Image
            source={i <= formData.stars ? STAR_FILLED : STAR_OUTLINE}
            style={[
              styles.starIcon,
              i <= formData.stars ? { tintColor: '#FFD700' } : { tintColor: '#B7C1CC' }
            ]}
          />
        </TouchableOpacity>
      );
    }
    return stars;
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#0E2A42', '#0E1928', '#0E1015']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        locations={[0, 0.5, 1]}
        style={styles.headerGradient}
      >
        {/* Status Bar Spacer */}
        <View style={styles.statusBarSpacer} />
        
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Rate the App</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>
      
      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { textAlign: 'center', fontSize: 16 }]}>How would you rate your experience?</Text>
          <View style={styles.ratingContainer}>
            {renderStars()}
          </View>
        </View>

        {/* Feedback text */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Tell us more</Text>
          <TextInput
            style={[styles.input, styles.feedbackInput]}
            placeholder="Write your feedback here..."
            placeholderTextColor="#6B7280"
            value={formData.feedback}
            onChangeText={(value) => onInputChange('feedback', value)}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            editable={!isLoading}
          />
        </View>

        {/* Submit Button */}
        <View style={styles.submitButtonWrapper}>
          <GradientButton
            title="Submit"
            onPress={onSubmit}
            disabled={isLoading}
            loading={isLoading}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default RateAppView;
