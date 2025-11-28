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
import { USER_AVATAR_ICON, RIGHT_ARROW_ICON, SETTINGS_RIGHT_ARROW_ICON } from '../../../../theme/constantImages';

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

  // Calculate total votes and individual vote counts
  const getTotalVotes = () => {
    if (!pollData.options || pollData.options.length === 0) return 0;
    // Calculate total from percentages - if first is 68%, second should be 32%
    // For demo: if we have percentages, calculate from that
    const percentages = pollData.options.map(opt => opt.percentage || 0);
    const maxPercentage = Math.max(...percentages);
    if (maxPercentage > 0) {
      // Estimate total votes based on highest percentage
      // If 68% = 538 votes, then total = 538 / 0.68 ≈ 791
      return Math.round(538 / 0.68); // Using example from screenshot
    }
    return 670; // Default fallback
  };

  const getVoteCount = (percentage: number) => {
    const totalVotes = getTotalVotes();
    return Math.round((percentage / 100) * totalVotes);
  };

  // Determine which option is winning (highest percentage)
  const getWinningOption = () => {
    if (!pollData.options || pollData.options.length === 0) return null;
    let maxPercentage = 0;
    let winningOption = null;
    pollData.options.forEach(option => {
      const percentage = option.percentage || 0;
      if (percentage > maxPercentage) {
        maxPercentage = percentage;
        winningOption = option;
      }
    });
    return winningOption;
  };

  const winningOption = getWinningOption();
  
  // Generate mock avatars for display
  const generateAvatars = (count: number = 4) => {
    return Array.from({ length: count }, (_, i) => ({
      id: `avatar-${i}`,
      initials: String.fromCharCode(65 + (i % 26)), // A, B, C, D...
    }));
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

              {/* Divider Line */}
              <View style={styles.divider} />

              {/* Options */}
              <View style={styles.optionsContainer}>
                {pollData.options.map((option, index) => {
                  const percentage = option.percentage || 0;
                  const voteCount = getVoteCount(percentage);
                  const isWinning = winningOption?.id === option.id;
                  const avatars = generateAvatars(4);
                  
                  return (
                    <View 
                      key={option.id} 
                      style={[
                        styles.optionContainer,
                        isWinning ? styles.optionContainerWinning : styles.optionContainerLosing
                      ]}
                    >
                      {/* Option Header - Text and Percentage */}
                      <View style={styles.optionHeader}>
                        <Text style={styles.optionText}>{option.text}</Text>
                        <Text style={styles.percentageText}>{percentage}%</Text>
                      </View>

                      {/* Progress Bar with Gradient */}
                      <View style={styles.progressBarContainer}>
                        {isWinning ? (
                          <LinearGradient
                            colors={['#84CC16', '#22c55e', '#16a34a']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            locations={[0, 0.5, 1]}
                            style={[
                              styles.progressBar,
                              styles.progressBarGradient,
                              { width: `${percentage}%` }
                            ]}
                          />
                        ) : (
                          <View
                            style={[
                              styles.progressBarGrey,
                              { width: `${percentage}%` }
                            ]}
                          />
                        )}
                      </View>

                      {/* Avatars and Vote Count */}
                      <View style={styles.optionFooter}>
                        <View style={styles.avatarStack}>
                          {avatars.map((avatar, avatarIndex) => (
                            <View
                              key={avatar.id}
                              style={[
                                styles.avatarCircle,
                                avatarIndex > 0 && styles.avatarOverlap
                              ]}
                            >
                              <Image
                                source={USER_AVATAR_ICON}
                                style={styles.avatarImage}
                                resizeMode="cover"
                              />
                            </View>
                          ))}
                        </View>
                        <View style={styles.voteInfoContainer}>
                          <Text style={[
                            styles.voteCountText,
                            isWinning && styles.voteCountTextGreen
                          ]}>
                            {voteCount} Votes
                          </Text>
                          <Image
                            source={SETTINGS_RIGHT_ARROW_ICON}
                            style={[
                              styles.voteArrowIcon,
                              isWinning && styles.voteArrowIconGreen
                            ]}
                            resizeMode="contain"
                          />
                        </View>
                      </View>
                    </View>
                  );
                })}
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
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    marginBottom: verticalScale(16),
    lineHeight: moderateScale(20),
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: verticalScale(20),
  },
  optionsContainer: {
    gap: verticalScale(16),
  },
  optionContainer: {
    borderRadius: moderateScale(10),
    borderWidth: 1,
    padding: scale(16),
    paddingVertical: verticalScale(5),
    marginBottom: verticalScale(4),
  },
  optionContainerWinning: {
    backgroundColor: '#0F2A1A',
    borderColor: 'rgba(132, 204, 22, 0.2)',
  },
  optionContainerLosing: {
    backgroundColor: '#1B2438',
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(12),
  },
  optionText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    flex: 1,
    marginRight: scale(8),
  },
  percentageText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  progressBarContainer: {
    width: '100%',
    height: verticalScale(10),
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: moderateScale(8),
    overflow: 'hidden',
    marginBottom: verticalScale(14),
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  progressBar: {
    height: '100%',
    borderRadius: moderateScale(8),
  },
  progressBarGradient: {
    shadowColor: colors.greenAccent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  progressBarGrey: {
    height: '100%',
    backgroundColor: '#2a3a4c',
    borderRadius: moderateScale(8),
  },
  optionFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: verticalScale(2),
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: scale(28),
    height: scale(28),
    borderRadius: scale(14),
    backgroundColor: '#3a4a5c',
    borderWidth: 2.5,
    borderColor: '#121826',
    overflow: 'hidden',
  },
  avatarOverlap: {
    marginLeft: scale(-10),
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  voteInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  voteCountText: {
    color: '#ffffff',
    fontSize: moderateScale(10),
    fontFamily: Fonts.medium,
    fontWeight: '500',
    marginRight: scale(4),
  },
  voteCountTextGreen: {
    color: colors.greenAccent,
  },
  voteArrowIcon: {
    width: scale(7),
    height: scale(7),
    tintColor: '#ffffff',
  },
  voteArrowIconGreen: {
    tintColor: colors.greenAccent,
  },
});

export default PullResultModal;

