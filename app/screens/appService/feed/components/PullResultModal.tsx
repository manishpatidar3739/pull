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
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { PollCardItem } from './PollCard';
import { Fonts } from '../../../../theme/Fonts';
import { colors } from '../../../../theme/colors';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { USER_AVATAR_ICON, RIGHT_ARROW_ICON, SETTINGS_RIGHT_ARROW_ICON } from '../../../../theme/constantImages';
import { apiCall } from '../../../../utils/httpClient';
import { UserContext } from '../../../../utils/UserContext';
import { useContext, useEffect, useState } from 'react';

interface PullResultModalProps {
  visible: boolean;
  onClose: () => void;
  pollData: PollCardItem | null;
  onOptionPress?: (optionId: string) => void;
  onVotePress?: (optionId: string, optionText: string) => void;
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
  onVotePress,
}) => {
  const { userData } = useContext(UserContext);
  const [voters, setVoters] = useState<any[]>([]);

  useEffect(() => {
    if (visible && pollData?.id && userData?.data?.tokens?.access) {
      fetchVoters();
    }
  }, [visible, pollData?.id, userData]);

  const fetchVoters = async () => {
    try {
      const accessToken = userData?.data?.tokens?.access;
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', `polls/${pollData?.id}/voters/`, null, headers);
      if (response && response.data) {
        setVoters(response.data);
      }
    } catch (error) {
      console.log('Error fetching voters in modal:', error);
    }
  };
  if (!pollData) return null;

  // Calculate total votes and individual vote counts
  const getTotalVotes = () => {
    if (pollData.totalVotes !== undefined) return pollData.totalVotes;
    if (!pollData.options || pollData.options.length === 0) return 0;

    // Fallback: Sum up vote counts if available
    const statedVotes = pollData.options.reduce((acc, opt) => acc + (opt.voteCount || 0), 0);
    if (statedVotes > 0) return statedVotes;

    return 0;
  };

  const getVoteCount = (option: typeof pollData.options[0]) => {
    if (option.voteCount !== undefined) return option.voteCount;
    return 0;
  };

  // Determine which option is winning (highest percentage)
  const getWinningOption = (): typeof pollData.options[0] | null => {
    if (!pollData.options || pollData.options.length === 0) return null;
    let maxPercentage = 0;
    let winningOption: typeof pollData.options[0] | null = null;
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
  const navigation = useNavigation();

  // Get voters for a specific option
  const getVotersForOption = (optionId: string, count: number = 4) => {
    if (!voters.length) return [];

    // Find the option object that matches the optionId
    const optionData = voters.find((v: any) => String(v.id) === String(optionId));

    if (!optionData || !optionData.voters) return [];

    return optionData.voters.slice(0, count).map((v: any) => {
      const name = v.first_name ? `${v.first_name} ${v.last_name || ''}`.trim() : (v.name || v.username || 'User');
      const profilePic = v.profile_pic || v.profile_image || v.avatar;

      return {
        id: v.id || Math.random().toString(),
        user: {
          ...v,
          profile_image: profilePic,
          name: name
        },
        initials: (v.first_name || v.name || v.username || 'U').charAt(0).toUpperCase()
      };
    });
  };

  const handleVotePress = (optionId: string, optionText: string) => {
    if (onVotePress) {
      onVotePress(optionId, optionText);
    } else {
      // Default navigation if handler not provided
      // @ts-ignore
      navigation.navigate('PullResultDetail', {
        optionId,
        optionText,
        pollId: pollData.id,
      });
      onClose(); // Close modal when navigating
    }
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
                {pollData.options.map((option, index) => {
                  const percentage = option.percentage || 0;
                  const voteCount = getVoteCount(option);
                  const isWinning = winningOption?.id === option.id;
                  const displayVoters = getVotersForOption(option.id, 4);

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

                      {/* Border Line */}
                      <View style={[
                        styles.optionBorderLine,
                        isWinning && styles.optionBorderLineWinning
                      ]} />

                      {/* Avatars and Vote Count */}
                      <View style={styles.optionFooter}>
                        <View style={styles.avatarStack}>
                          {displayVoters.map((voter: any, avatarIndex: any) => {
                            const hasAvatar = !!voter.user?.profile_image;
                            const avatarUrl = voter.user?.profile_image?.startsWith('http')
                              ? voter.user.profile_image
                              : `https://api.pullapp.net${voter.user.profile_image}`;

                            return (
                              <View
                                key={voter.id}
                                style={[
                                  styles.avatarCircle,
                                  avatarIndex > 0 && styles.avatarOverlap,
                                  !hasAvatar && styles.avatarCircleInitials
                                ]}
                              >
                                {hasAvatar ? (
                                  <Image
                                    source={{ uri: avatarUrl }}
                                    style={styles.avatarImage}
                                    resizeMode="cover"
                                  />
                                ) : (
                                  <Text style={styles.avatarInitialsText}>
                                    {voter.initials}
                                  </Text>
                                )}
                              </View>
                            );
                          })}
                        </View>
                        <TouchableOpacity
                          style={styles.voteInfoContainer}
                          // onPress={() => handleVotePress(option.id, option.text)}
                          activeOpacity={0.7}
                        >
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
                        </TouchableOpacity>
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
    backgroundColor: 'transparent',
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
    fontWeight: '500',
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
    textAlign: 'center'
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
    paddingVertical: verticalScale(5),
    marginBottom: verticalScale(4),
  },
  optionContainerWinning: {
    backgroundColor: '#142626',
    borderColor: 'rgba(132, 204, 22, 0.2)',
  },
  optionContainerLosing: {
    backgroundColor: '#1A2430',
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(16),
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
    fontWeight: '400',
  },
  optionBorderLine: {
    width: '100%',
    marginVertical: verticalScale(10),
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    // marginBottom: verticalScale(12),
    // marginTop: verticalScale(8),
  },
  optionBorderLineWinning: {
    backgroundColor: 'rgba(132, 204, 22, 0.3)',
  },
  optionFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: verticalScale(2),
    paddingHorizontal: verticalScale(10)
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: scale(25),
    height: scale(25),
    borderRadius: scale(14),
    backgroundColor: '#3a4a5c',
    borderWidth: 2.5,
    borderColor: '#121826',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarCircleInitials: {
    backgroundColor: '#3a4a5c',
  },
  avatarInitialsText: {
    color: '#ffffff',
    fontSize: moderateScale(10),
    fontFamily: Fonts.bold,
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
    fontSize: moderateScale(11),
    fontFamily: Fonts.medium,
    fontWeight: '500',
    marginRight: scale(4),
  },
  voteCountTextGreen: {
    color: colors.greenAccent,
  },
  voteArrowIcon: {
    width: scale(8),
    height: scale(8),
    tintColor: '#ffffff',
  },
  voteArrowIconGreen: {
    tintColor: colors.greenAccent,
  },
});

export default PullResultModal;

