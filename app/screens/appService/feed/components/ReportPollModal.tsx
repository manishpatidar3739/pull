import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import GradientButton from '../../../../components/GradientButton';
import { Fonts } from '../../../../theme/Fonts';
import { colors } from '../../../../theme/colors';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

interface ReportPollModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit?: (selectedCategories: string) => void; // Will be comma-separated string
}

const reportCategories = [
  'Profanity',
  'Sexual content',
  'Harrassment',
  'Spam',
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
}) => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev => {
      if (prev.includes(category)) {
        // Remove if already selected
        return prev.filter(c => c !== category);
      } else {
        // Add if not selected
        return [...prev, category];
      }
    });
  };

  const handleSubmit = () => {
    if (selectedCategories.length === 0) {
      return;
    }
    // Pass all selected categories as comma-separated string or array
    onSubmit?.(selectedCategories.join(', '));
    setSelectedCategories([]);
    onClose();
  };

  const handleClose = () => {
    setSelectedCategories([]);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={handleClose}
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
            <Text style={styles.headerTitle}>Report</Text>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Content */}
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Question */}
            <Text style={styles.questionText}>
              Why are you reporting this pull?
            </Text>

            {/* Info Message */}
            <Text style={styles.infoText}>
              Your report is anonymous. If someone is in immediate danger, call the local emergency services- don't wait.
            </Text>

            {/* Category Options */}
            <View style={styles.categoriesContainer}>
              {reportCategories.map((category) => {
                const isSelected = selectedCategories.includes(category);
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
          </ScrollView>

          {/* Report Button */}
          <View style={styles.buttonContainer}>
            <GradientButton
              title="Report"
              onPress={handleSubmit}
              disabled={selectedCategories.length === 0}
            />
          </View>
        </TouchableOpacity>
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
    backgroundColor: '#121826',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    maxHeight: '90%',
    flexDirection: 'column',
    paddingBottom: verticalScale(30),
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
    // Remove height constraints to allow content to show
  },
  scrollContent: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(4),
    paddingBottom: verticalScale(20),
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
    marginTop: verticalScale(8),
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: verticalScale(16),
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
    paddingTop: verticalScale(20),
  },
});

export default ReportPollModal;

