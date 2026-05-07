import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import GradientButton from './GradientButton';
import { Fonts } from '../theme/Fonts';
import { colors } from '../theme/colors';
import { moderateScale, verticalScale, scale } from '../utils/scale';

interface ReportPollModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit?: (selectedCategories: string) => void; // Will be comma-separated string
  type?: 'pull' | 'user' | 'comment';
  userName?: string;
}

const reportCategories = [
  'Spam',
  'Sexual content',
  'Profanity',
  'Harassment',
  'Other',
];

/**
 * ReportPollModal Component
 * 
 * Modal for reporting a poll with checkbox options
 * Same design as shown in screenshot
 */
const ReportPollModal: React.FC<ReportPollModalProps> = ({
  visible,
  onClose,
  onSubmit,
  type,
  userName,
}) => {
  const [state, setState] = useState({
    selectedCategory: null as string | null,
    otherReason: ''
  });

  const { selectedCategory, otherReason } = state;

  const handleCategoryToggle = (category: string) => {
    setState(prev => ({
      ...prev,
      selectedCategory: prev.selectedCategory === category ? null : category
    }));
  };

  const handleSubmit = () => {
    if (!selectedCategory) {
      return;
    }

    // Process selected category, adding the other reason if "Other" is selected
    let finalReport = selectedCategory;
    if (selectedCategory === 'Other' && otherReason.trim()) {
      finalReport = `${otherReason.trim()}`;
    }

    // Pass selected category as string
    onSubmit?.(finalReport);
    setState({ selectedCategory: null, otherReason: '' });
    onClose();
  };

  const handleClose = () => {
    setState({ selectedCategory: null, otherReason: '' });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}
      statusBarTranslucent
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={handleClose}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ width: '100%', justifyContent: 'flex-end' }}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        >
          <TouchableOpacity
            style={styles.modalContainer}
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Grab Handle */}
            <View style={styles.grabHandle} />

            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.headerTitle}>
                {type === 'user' ? 'Report User' : type === 'comment' ? 'Report Comment' : 'Report'}
              </Text>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Content Container */}
            <View style={styles.contentContainer}>
              <ScrollView
                style={styles.scrollView}
                contentContainerStyle={[
                  styles.scrollContent,
                  selectedCategory === 'Other' && { paddingBottom: verticalScale(100) }
                ]}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                {/* Question */}
                <Text style={styles.questionText}>
                  Why are you reporting this {type === 'user' ? (userName || 'user') : type === 'comment' ? 'comment' : 'pull'}?
                </Text>

                {/* Info Message */}
                <Text style={styles.infoText}>
                  {type === 'user' || type === 'comment'
                    ? 'Help us understand what is happening. Your report is anonymous.'
                    : "Your report is anonymous. If someone is in immediate danger, call the local emergency services- don't wait."}
                </Text>

                {/* Category Options */}
                <View style={styles.categoriesContainer}>
                  {reportCategories.map((category) => {
                    const isSelected = selectedCategory === category;
                    return (
                      <TouchableOpacity
                        key={category}
                        style={styles.categoryItem}
                        onPress={() => handleCategoryToggle(category)}
                        activeOpacity={0.7}
                      >
                        <View style={[
                          styles.checkbox,
                          isSelected && styles.checkboxSelected
                        ]}>
                          {isSelected && (
                            <Text style={styles.checkmark}>✓</Text>
                          )}
                        </View>
                        <Text style={[
                          styles.categoryText,
                          isSelected && styles.categoryTextSelected
                        ]}>
                          {category}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {/* Other Reason Input */}
                {selectedCategory === 'Other' && (
                  <View style={styles.otherInputContainer}>
                    <TextInput
                      style={styles.otherInput}
                      placeholder="Tell us more (optional)"
                      placeholderTextColor="#9ca3af"
                      value={otherReason}
                      onChangeText={(text) => setState(prev => ({ ...prev, otherReason: text }))}
                      multiline
                      numberOfLines={4}
                      textAlignVertical="top"
                    />
                  </View>
                )}
              </ScrollView>
            </View>

            {/* Report Button */}
            <View style={styles.buttonContainer}>
              <GradientButton
                title="Report"
                onPress={handleSubmit}
                disabled={!selectedCategory || (selectedCategory === 'Other' && !otherReason.trim())}
              />
            </View>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    width: '100%',
    backgroundColor: '#1f232eff',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    maxHeight: '110%',
    flexDirection: 'column',
    paddingBottom: verticalScale(20), // Reduced
  },
  contentContainer: {
    maxHeight: verticalScale(450), // Standardized height for content area
  },
  grabHandle: {
    width: scale(40),
    height: scale(4),
    backgroundColor: '#3a4a5c',
    borderRadius: moderateScale(2),
    alignSelf: 'center',
    marginTop: verticalScale(12),
    marginBottom: verticalScale(20),
  },
  header: {
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(16),
    alignItems: 'center',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: moderateScale(18),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: scale(20),
    marginBottom: verticalScale(20),
  },
  scrollView: {
    flexGrow: 0,
  },
  scrollContent: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(4),
  },
  questionText: {
    color: '#ffffff',
    fontSize: moderateScale(18),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    marginBottom: verticalScale(5),
    textAlign: 'center'
  },
  infoText: {
    color: '#9ca3af',
    fontSize: moderateScale(15),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    lineHeight: moderateScale(20),
    textAlign: 'center',
    width: '90%',
    alignSelf: 'center'
  },
  categoriesContainer: {
    marginTop: verticalScale(4),
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: verticalScale(12),
  },
  checkbox: {
    width: scale(20),
    height: scale(20),
    borderRadius: moderateScale(4),
    borderWidth: 2,
    borderColor: '#ffffff',
    marginRight: scale(12),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkboxSelected: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  categoryText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    flex: 1,
    textTransform: 'capitalize'
  },
  categoryTextSelected: {
    color: '#10B981',
  },
  buttonContainer: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(8),
  },
  otherInputContainer: {
    marginTop: verticalScale(10),
  },
  otherInput: {
    backgroundColor: '#1f2937',
    borderRadius: moderateScale(12),
    padding: scale(15),
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    minHeight: verticalScale(100),
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
});

export default ReportPollModal;

