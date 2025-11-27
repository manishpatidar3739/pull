import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { PollCardItem } from './PollCard';
import { Fonts } from '../../../../theme/Fonts';
import { colors } from '../../../../theme/colors';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
// Close icon will be text-based

interface PullResultModalProps {
  visible: boolean;
  onClose: () => void;
  pollData: PollCardItem | null;
  onOptionPress?: (optionId: string) => void;
}

/**
 * PullResultModal Component
 * 
 * Modal showing poll results with vote counts and percentages
 */
const PullResultModal: React.FC<PullResultModalProps> = ({
  visible,
  onClose,
  pollData,
  onOptionPress,
}) => {
  if (!pollData) return null;

  const getVoteCount = (percentage: number) => {
    // Calculate vote count based on percentage
    // For now using mock calculation - replace with actual API data
    // If first option is 68%, calculate based on that
    const totalVotes = 670; // Approximate total (538 + 132)
    return Math.round((percentage / 100) * totalVotes);
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity
          style={styles.modalContainer}
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Pull Result</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={onClose}
              activeOpacity={0.7}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Content */}
          <View style={styles.contentWrapper}>
            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
            >
              {/* Question */}
              <Text style={styles.questionText}>
                {pollData.question}
              </Text>

              {/* Options */}
              <View style={styles.optionsContainer}>
             
              </View>
            </ScrollView>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    width: '100%',
    backgroundColor: '#121826',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    maxHeight: '85%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(16),
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
  },
  closeButton: {
    width: scale(30),
    height: scale(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(20),
    fontFamily: Fonts.regular,
  },
  contentWrapper: {
    flexShrink: 1,
  },
  scrollView: {
    flexShrink: 1,
  },
  scrollContent: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(24),
  },
  questionText: {
    color: '#ffffff',
    fontSize: moderateScale(13),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    marginBottom: verticalScale(16),
    lineHeight: moderateScale(18),
  },
  optionsContainer: {
    gap: verticalScale(10),
  },
  optionCard: {
    borderRadius: moderateScale(12),
    overflow: 'hidden',
  },
  optionGradient: {
    borderRadius: moderateScale(10),
    padding: scale(12),
    paddingVertical: verticalScale(14),
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarStack: {
    flexDirection: 'row',
    marginRight: scale(8),
    alignItems: 'center',
  },
  avatarCircle: {
    width: scale(18),
    height: scale(18),
    borderRadius: scale(9),
    backgroundColor: '#3a4a5c',
    borderWidth: 1.5,
    borderColor: '#121826',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: moderateScale(7),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  optionTextContainer: {
    flex: 1,
  },
  optionText: {
    color: '#9ca3af',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    marginBottom: verticalScale(4),
  },
  optionTextWhite: {
    color: '#ffffff',
  },
  voteInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  voteCount: {
    color: '#6B7280',
    fontSize: moderateScale(11),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    marginRight: scale(2),
  },
  voteCountWhite: {
    color: '#ffffff',
    fontSize: moderateScale(11),
  },
  voteArrow: {
    color: '#6B7280',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    marginLeft: scale(2),
  },
  voteArrowWhite: {
    color: '#ffffff',
    fontSize: moderateScale(14),
  },
  percentageText: {
    color: '#9ca3af',
    fontSize: moderateScale(13),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    marginLeft: scale(8),
  },
  percentageTextWhite: {
    color: '#ffffff',
    fontSize: moderateScale(13),
  },
});

export default PullResultModal;

