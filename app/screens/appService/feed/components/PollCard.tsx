import React, { useState, useContext, useEffect, useCallback, memo } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { styles } from './styles';
import { CHECK_CIRCLE_ICON, RADIO_BUTTON_UNCHECKED_ICON, STAR_FILLED_ICON, STAR_UNFILLED_ICON, STATES_ICON, COMMENT_ICON, SHARE_ICON, THREE_DOT_ICON, HEART_COMMENT_ICON, UNHEART_COMMENT_ICON, CHART_ICON, LOCK_ICON, LOGO_ICON } from '../../../../theme/constantImages';
import PollActionsModal from './PollActionsModal';
import ReportPollModal from '../../../../components/ReportPollModal';
import SharePollModal from './SharePollModal';
import PullResultModal from './PullResultModal';
import CommentsModal, { Comment } from './CommentsModal';
import { UserContext } from '../../../../utils/UserContext';
import { apiCall } from '../../../../utils/httpClient';
import apiEndPoints from '../../../../utils/apiEndPoints';
import { showCustomAlertMessage } from '../../../../components/showAlertMessage';
import { verticalScale } from '../../../../utils/scale';
import { useNavigation } from '@react-navigation/native';
import GhostUserIcon from '../../../../components/GhostUserIcon';
import BlurredText from '../../../../components/BlurredText';
import SafetyModal from '../../../../components/SafetyModal';
import { moderateScale, scale } from '../../../../utils/scale';

/**
 * PollOption interface - represents a single poll option
 * @property id - Unique identifier for the option
 * @property text - The option text to display
 * @property percentage - Optional percentage value from API (e.g., 32, 68)
 * @property voteCount - Number of votes this option has received
 */
export interface PollOption {
  id: string;
  text: string;
  percentage?: number;
  voteCount?: number;
}

/**
 * PollCardItem interface - represents a complete poll card
 * All fields are designed to work with API responses
 * @property id - Unique identifier for the poll
 * @property friendName - Name of the poll creator
 * @property friendAvatar - Optional avatar URL (future use)
 * @property question - The poll question text
 * @property options - Array of poll options with percentages from API
 * @property views - Number of views
 * @property comments - Number of comments
 * @property shares - Optional number of shares
 * @property selectedOptionId - Optional ID of selected option (set after user selects)
 * @property isFavorite - Optional favorite status
 * @property totalVotes - Total number of votes across all options
 * @property creatorId - ID of the user who created the poll
 */
export interface PollCardItem {
  id: string;
  friendName: string;
  friendAvatar?: string;
  question: string;
  options: PollOption[];
  views: number;
  comments: number;
  shares?: number;
  selectedOptionId?: string;
  hasVoted?: boolean;
  isFavorite?: boolean;
  isLiked?: boolean;
  likes: number;
  totalVotes?: number;
  creatorId?: string;
  isGhost?: boolean;
  isAnonymous?: boolean;
  isBlocked?: boolean;
  isPotd?: boolean;
}

interface PollCardProps {
  item: PollCardItem;
  onOptionSelect?: (pullId: string, optionId: string) => void;
  onToggleFavorite?: (pullId: string) => void;
  onShare?: (item: PollCardItem) => void;
  onMenu?: (item: PollCardItem) => void;
  onPress?: (item: PollCardItem) => void;
  onForwardToGroup?: (item: PollCardItem) => void;
  onNotInterested?: (item: PollCardItem) => void;
  onBlockUser?: (item: PollCardItem) => void;
  onUnblockUser?: (item: PollCardItem) => void;
  onReport?: (item: PollCardItem, category: string) => void;
  onAvatarPress?: (item: PollCardItem) => void;
  onToggleLike?: (pullId: string) => void;
  onCopyLink?: () => void;
  onShareTo?: () => void;
  onWhatsApp?: () => void;
  onInstagram?: () => void;
  onCopy?: () => void;
  comments?: Comment[];
  onSendComment?: (text: string) => void;
  onReply?: (commentId: string, text: string) => void;
  onLike?: (commentId: string) => void;
  onShareSuccess?: (pullId: string) => void;
  onCommentUpdate?: (pullId: string, delta?: number) => void;
  autoOpenComments?: boolean;
  isMyPulls?: boolean;
  hidePullResult?: boolean;
  onDeletePull?: (pullId: string) => void;
  isPotd?: boolean;
  isExpired?: boolean;
}

/**
 * PollCard Component
 * 
 * This component is fully dynamic and ready for API integration.
 * 
 * Usage with API data:
 * ```typescript
 * // Example API response mapping:
 * const apiData = {
 *   poll_id: "123",
 *   creator_name: "John Doe",
 *   poll_question: "Your question?",
 *   poll_options: [
 *     { option_id: "1", option_text: "Yes", vote_percentage: 32 },
 *     { option_id: "2", option_text: "No", vote_percentage: 68 }
 *   ],
 *   total_views: 1555,
 *   total_comments: 432,
 *   total_shares: 432,
 *   is_favorite: false
 * };
 * 
 * // Map to PollCardItem:
 * const pollCardItem: PollCardItem = {
 *   id: apiData.poll_id,
 *   friendName: apiData.creator_name,
 *   question: apiData.poll_question,
 *   options: apiData.poll_options.map(opt => ({
 *     id: opt.option_id,
 *     text: opt.option_text,
 *     percentage: opt.vote_percentage // This comes from API
 *   })),
 *   views: apiData.total_views,
 *   comments: apiData.total_comments,
 *   shares: apiData.total_shares,
 *   isFavorite: apiData.is_favorite,
 *   selectedOptionId: undefined // Set this when user selects an option
 * };
 * ```
 */
const PollCardComponent = (props: PollCardProps) => {
  const navigation = useNavigation();
  const userContext = useContext(UserContext);
  const userData = userContext?.userData;

  const {
    item,
    onOptionSelect,
    onToggleFavorite,
    onShare,
    onMenu,
    onPress,
    onForwardToGroup,
    onNotInterested,
    onBlockUser,
    onUnblockUser,
    onReport,
    onAvatarPress,
    onToggleLike,
    onCopyLink,
    onShareTo,
    onWhatsApp,
    onInstagram,
    onCopy,
    onShareSuccess,
    autoOpenComments,
    isMyPulls,
    hidePullResult = true,
    onDeletePull,
    isPotd,
    isExpired,
    onCommentUpdate,
  } = props;

  const [modalVisible, setModalVisible] = useState(false);
  const [reportModalVisible, setReportModalVisible] = useState(false);
  const [shareModalVisible, setShareModalVisible] = useState(false);
  const [pullResultModalVisible, setPullResultModalVisible] = useState(false);
  const [commentsModalVisible, setCommentsModalVisible] = useState(false);
  const [pollComments, setPollComments] = useState<Comment[]>([]);
  const [isLoadingComments, setIsLoadingComments] = useState(false);
  const [safetyTarget, setSafetyTarget] = useState<{ userId: string, userName: string } | null>(null);
  const [reportTarget, setReportTarget] = useState<{ userId: string, userName: string } | null>(null);
  const [hasAutoOpened, setHasAutoOpened] = useState(false);

  // Safety early return AFTER hooks
  if (!item) return null;

  const handleUserProfilePress = useCallback((userId: string, userName: string) => {
    setCommentsModalVisible(false);
    if (String(userId) === String(userData?.data?.user?.id)) {
      // @ts-ignore
      navigation.navigate('MainTabs', { screen: 'Profile' });
    } else {
      // @ts-ignore
      navigation.navigate('OtherUserProfile', { userId, userName });
    }
  }, [navigation, userData]);

  const fetchComments = useCallback(async () => {
    if (!userData?.data?.tokens?.access) return;

    try {
      setIsLoadingComments(true);
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('GET', (apiEndPoints as any).POLL_COMMENTS(item.id), null, headers);

      if (response?.status === 200) {
        const rawComments = response.data?.results || response.data || [];
        // Filter out comments that are actually replies (they have a parent ID)
        const rootComments = rawComments.filter((c: any) => !c.parent);

        const mappedComments: Comment[] = rootComments.map((c: any) => ({
          id: c.id.toString(),
          userId: c.user?.id?.toString() || '',
          userName: c.user?.display_name || c.user?.username || 'User',
          userAvatar: c.user?.profile_pic ? `https://api.pullapp.net${c.user.profile_pic}` : undefined,
          text: c.content,
          date: new Date(c.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
          likes: c.likes_count || 0,
          isLiked: c.is_liked || false,
          isGhost: !!(c.is_ghost_mode || c.user?.is_ghost_mode || c.user?.is_ghost || c.user?.profile?.is_ghost_mode || c.user?.profile?.is_ghost ||
            (c.user?.display_name || '').toLowerCase().includes('ghost') ||
            (c.user?.username || '').toLowerCase().includes('ghost') ||
            (c.user?.first_name || '').toLowerCase().includes('ghost')),
          isBlocked: c.user?.is_blocked || c.user?.profile?.is_blocked || c.user?.blocked || c.user?.profile?.blocked || false,
          replies: (c.replies || []).map((r: any) => ({
            id: r.id.toString(),
            userId: r.user?.id?.toString() || '',
            userName: r.user?.display_name || r.user?.username || 'User',
            userAvatar: r.user?.profile_pic ? `https://api.pullapp.net${r.user.profile_pic}` : undefined,
            text: r.content,
            date: new Date(r.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
            likes: r.likes_count || 0,
            isLiked: r.is_liked || false,
            isGhost: !!(r.is_ghost_mode || r.user?.is_ghost_mode || r.user?.is_ghost || r.user?.profile?.is_ghost_mode || r.user?.profile?.is_ghost ||
              (r.user?.display_name || '').toLowerCase().includes('ghost') ||
              (r.user?.username || '').toLowerCase().includes('ghost') ||
              (r.user?.first_name || '').toLowerCase().includes('ghost')),
            isBlocked: r.user?.is_blocked || r.user?.profile?.is_blocked || r.user?.blocked || r.user?.profile?.blocked || false,
          })).sort((a: any, b: any) => (b.likes || 0) - (a.likes || 0))
        }));

        // Sort root comments by total likes (root likes + sum of replies' likes)
        const sortedComments = [...mappedComments].sort((a, b) => {
          const totalLikesA = (a.likes || 0) + (a.replies || []).reduce((acc, r) => acc + (r.likes || 0), 0);
          const totalLikesB = (b.likes || 0) + (b.replies || []).reduce((acc, r) => acc + (r.likes || 0), 0);
          return totalLikesB - totalLikesA;
        });

        setPollComments(sortedComments);
      }
    } catch (error) {
      console.error('Fetch comments error:', error);
    } finally {
      setIsLoadingComments(false);
    }
  }, [userData, item.id]);

  useEffect(() => {
    if (commentsModalVisible) {
      setPollComments([]); // Clear stale comments to avoid visual flashing/mapping issues
      fetchComments();
    }
  }, [commentsModalVisible, fetchComments]);

  useEffect(() => {
    if (autoOpenComments && !hasAutoOpened) {
      setCommentsModalVisible(true);
      setHasAutoOpened(true);
    }
  }, [autoOpenComments, hasAutoOpened]);

  const handleSendComment = useCallback(async (text: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const payload = { content: text };
      const response = await apiCall('POST', (apiEndPoints as any).CREATE_COMMENT(item.id), payload, headers);

      if (response?.status === 201 || response?.status === 200) {
        fetchComments();
        onCommentUpdate?.(item.id);
      }
    } catch (error) {
      console.error('Send comment error:', error);
    }
  }, [userData, item.id, onCommentUpdate]);

  const handleReplyComment = useCallback(async (commentId: string, text: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const payload = { content: text, parent: commentId };
      const response = await apiCall('POST', (apiEndPoints as any).CREATE_COMMENT(item.id), payload, headers);

      if (response?.status === 201 || response?.status === 200) {
        fetchComments();
      }
    } catch (error) {
      console.error('Reply comment error:', error);
    }
  }, [userData, item.id]);

  const handleLikeComment = async (commentId: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('POST', (apiEndPoints as any).COMMENT_LIKE(commentId), null, headers);

      if (response?.status === 200 || response?.status === 201) {
        setPollComments((prev) =>
          prev.map((c) => {
            if (c.id === commentId) {
              const newIsLiked = response.data?.is_liked !== undefined ? response.data.is_liked : !c.isLiked;
              return {
                ...c,
                isLiked: newIsLiked,
                likes: (c.likes || 0) + (newIsLiked ? 1 : -1)
              };
            }
            if (c.replies) {
              return {
                ...c,
                replies: c.replies.map((r) => {
                  if (r.id === commentId) {
                    const newIsLiked = response.data?.is_liked !== undefined ? response.data.is_liked : !r.isLiked;
                    return {
                      ...r,
                      isLiked: newIsLiked,
                      likes: (r.likes || 0) + (newIsLiked ? 1 : -1)
                    };
                  }
                  return r;
                })
              };
            }
            return c;
          })
        );
        // fetchComments(); // Remove to prevent optimistic state from being overwritten by immediate fetch
      }
    } catch (error) {
      console.error('Like comment error:', error);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('DELETE', (apiEndPoints as any).COMMENT_DELETE(commentId), null, headers);

      if (response?.status === 200 || response?.status === 204) {
        // showCustomAlertMessage('Success', 'Comment deleted successfully', 'success');
        setPollComments((prev) => {
          // Remove the comment from root comments or replies
          const filtered = prev.filter((c) => c.id !== commentId);
          return filtered.map((c) => ({
            ...c,
            replies: (c.replies || []).filter((r) => r.id !== commentId)
          }));
        });
        onCommentUpdate?.(item.id, -1);
      } else {
        showCustomAlertMessage('Error', 'Failed to delete comment', 'danger');
      }
    } catch (error) {
      console.error('Delete comment error:', error);
      showCustomAlertMessage('Error', 'Something went wrong while deleting comment', 'danger');
    }
  };

  const handleReportComment = async (commentId: string, reason: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };

      const reasonMap: Record<string, string> = {
        'Spam': 'spam',
        'Sexual content': 'sexual_content',
        'Profanity': 'profanity',
        'Harassment': 'harassment',
        'Other': 'other',
      };

      const apiReason = reasonMap[reason] || 'other';
      const payload = {
        reason: apiReason,
        detail: reason
      };

      const response = await apiCall('POST', (apiEndPoints as any).COMMENT_REPORT(commentId), payload, headers);

      if (response?.status === 200 || response?.status === 201) {
        showCustomAlertMessage('Success', 'Comment reported successfully', 'success');
      } else {
        showCustomAlertMessage('Error', response?.data?.message || 'Failed to report comment', 'danger');
      }
    } catch (error: any) {
      console.error('Report comment error:', error);
      showCustomAlertMessage('Error', error.message || 'Something went wrong while reporting comment', 'danger');
    }
  };

  const handleLikePress = (e?: any) => {
    e?.stopPropagation();
    onToggleLike?.(item.id);
  };

  const handleOptionPress = (optionId: string, e?: any) => {
    e?.stopPropagation();

    if (isExpired) {
      showCustomAlertMessage('Results Locked', 'Results are locked. Voting is closed for this pull.', 'info');
      return;
    }



    // In a feed context, we might want to prevent double voting
    // but in a chat context, the server might handle it.
    // Let's allow the call to onOptionSelect and let the handler decide.
    onOptionSelect?.(item.id, optionId);
  };

  const handleFavoritePress = (e?: any) => {
    e?.stopPropagation();
    onToggleFavorite?.(item.id);
  };

  const handleSharePress = (e?: any) => {
    e?.stopPropagation();
    setShareModalVisible(true);
    onShare?.(item);
  };

  const handleAvatarPress = (e?: any) => {
    e?.stopPropagation();
    if (item.isGhost) {
      setSafetyTarget({ userId: item.creatorId || '', userName: 'Ghost User' });
    } else {
      onAvatarPress?.(item);
    }
  };

  const handleBlockAction = useCallback(() => {
    if (safetyTarget) {
      const { userId, userName, isBlocked } = safetyTarget as any;
      // 1. Close Safety Modal and Comments Modal immediately
      setSafetyTarget(null);
      setCommentsModalVisible(false);

      // 2. Trigger the block/unblock for the SPECIFIC user
      if (isBlocked) {
        onUnblockUser?.({ ...item, creatorId: userId });
      } else {
        onBlockUser?.({ ...item, creatorId: userId });
      }

      // 3. Show success message (handled in parent or here for consistency)
      // The parent already shows success messages in index.tsx, but let's keep it consistent
      // showCustomAlertMessage('Success', `You have ${isBlocked ? 'unblocked' : 'blocked'} ${userName}.`, 'success');
    }
  }, [safetyTarget, onBlockUser, onUnblockUser, item]);

  const handleReportAction = useCallback(() => {
    if (safetyTarget) {
      setReportTarget(safetyTarget);
      setSafetyTarget(null);
    }
  }, [safetyTarget]);

  const handleUserReportSubmit = useCallback((reason: string) => {
    if (reportTarget) {
      onReport?.(item, reason);
      setReportTarget(null);
    }
  }, [reportTarget, onReport, item]);

  const handleCloseShareModal = () => {
    setShareModalVisible(false);
  };

  const handleStatesPress = (e?: any) => {
    e?.stopPropagation();
    // setPullResultModalVisible(true);
  };

  const handleClosePullResultModal = () => {
    setPullResultModalVisible(false);
  };

  const handleMenuPress = (e: any) => {
    e?.stopPropagation();
    setModalVisible(true);
    onMenu?.(item);
  };

  const handleCardPress = () => {
    onPress?.(item);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  const handleReportPress = () => {
    setModalVisible(false);
    setReportModalVisible(true);
  };

  const handlePollReportSubmit = (category: string) => {
    onReport?.(item, category);
    setReportModalVisible(false);
  };

  const handleCloseReportModal = () => {
    setReportModalVisible(false);
  };

  return (
    <TouchableOpacity
      style={styles.friendPullCard}
      // onPress={handleCardPress}
      disabled
      activeOpacity={0.8}
    >
      {/* Header with Avatar and Star */}
      <View style={styles.friendPullHeader}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {(!item.isAnonymous || isPotd || item.isPotd) && (
            <TouchableOpacity
              style={styles.friendPullAvatarContainer}
              onPress={(e) => handleAvatarPress(e)}
              activeOpacity={0.7}
              disabled={isPotd || item.isPotd}
            >
              {isPotd || item.isPotd ? (
                <Image
                  source={LOGO_ICON}
                  style={styles.friendPullAvatarImage}
                  resizeMode="cover"
                />
              ) : item.isGhost ? (
                <GhostUserIcon size={moderateScale(32)} />
              ) : item.friendAvatar ? (
                <Image
                  source={{ uri: item.friendAvatar }}
                  style={styles.friendPullAvatarImage}
                  resizeMode="cover"
                />
              ) : (
                <Text style={styles.friendPullAvatarText}>
                  {item.friendName.split(' ').filter(p => p.length > 0).slice(0, 2).map(p => p[0]?.toUpperCase()).join('') || item.friendName.charAt(0).toUpperCase()}
                </Text>
              )}
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity
          style={styles.friendPullStarButton}
          onPress={handleLikePress}
          activeOpacity={0.7}
        >
          <Image
            source={item.isLiked ? STAR_FILLED_ICON : STAR_UNFILLED_ICON}
            style={[styles.friendPullStarIcon, {}]}
          />
        </TouchableOpacity>
      </View>

      {/* Question */}
      <Text style={styles.friendPullQuestion}>
        {item.question}
      </Text>

      {/* Poll Options */}
      <View style={styles.friendPullOptionsContainer}>
        {item.options.map((option) => {
          const isSelected = item.selectedOptionId === option.id;

          // Verify that the selection is valid for THIS poll
          const isSelectionValid = item.selectedOptionId !== undefined &&
            item.selectedOptionId !== null &&
            item.options.some(opt => opt.id === item.selectedOptionId);

          // Show results if user has voted (either specifically or generally) or if it's expired
          const showPercentageAndBar = (item.hasVoted || isSelectionValid || isExpired) &&
            option.percentage !== undefined &&
            option.percentage !== null;

          // Use percentage from API data
          const percentage = option.percentage ?? 0;

          return (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.friendPullOption,
                { borderBottomWidth: showPercentageAndBar ? 0 : 1 },
                isSelected && styles.friendPullOptionSelected
              ]}
              onPress={(e) => handleOptionPress(option.id, e)}
              activeOpacity={item.hasVoted ? 1 : 0.7}
              disabled={item.hasVoted}
            >
              <View style={styles.friendPullOptionRow}>
                <Image
                  source={isSelected ? CHECK_CIRCLE_ICON : RADIO_BUTTON_UNCHECKED_ICON}
                  style={styles.friendPullRadioIcon}
                  resizeMode="contain"
                />
                <View style={styles.friendPullOptionContent}>
                  <Text style={styles.friendPullOptionText} numberOfLines={3} ellipsizeMode="tail">{option.text}</Text>
                  {showPercentageAndBar && (
                    <Text style={styles.friendPullOptionPercentage}>{percentage}%</Text>
                  )}
                </View>
              </View>
              <View style={[
                styles.friendPullProgressBarContainer,
                isSelected && styles.friendPullProgressBarContainerSelected,
                { opacity: showPercentageAndBar ? 1 : 0 }
              ]}>
                <View
                  style={[
                    styles.friendPullProgressBar,
                    { width: `${percentage}%` },
                    isSelected && styles.friendPullProgressBarSelected
                  ]}
                />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Footer with Icons */}
      <View style={styles.friendPullFooter}>
        <TouchableOpacity
          style={styles.friendPullIconButton}
          onPress={handleStatesPress}
          activeOpacity={0.7}
        >
          <Image
            source={STATES_ICON}
            style={styles.friendPullIcon}
          />
          <Text style={styles.friendPullIconText}>
            {(item.totalVotes || item.options.reduce((acc, opt) => acc + (opt.voteCount || 0), 0) || 0).toLocaleString()}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.friendPullIconButton,
            !(item.hasVoted || (item.selectedOptionId !== undefined && item.selectedOptionId !== null) || item.creatorId === userData?.data?.user?.id || isExpired) && styles.friendPullIconButtonLocked
          ]}
          disabled={!(item.hasVoted || (item.selectedOptionId !== undefined && item.selectedOptionId !== null) || item.creatorId === userData?.data?.user?.id || isExpired)}
          onPress={(e) => {
            e?.stopPropagation();
            setCommentsModalVisible(true);
          }}
          activeOpacity={0.7}
        >
          <Image source={COMMENT_ICON} style={styles.friendPullIcon} />
          <Text style={styles.friendPullIconText}>{item.comments}</Text>
          {!(item.hasVoted || (item.selectedOptionId !== undefined && item.selectedOptionId !== null) || item.creatorId === userData?.data?.user?.id || isExpired) && (
            <Image source={LOCK_ICON} style={styles.friendPullLockIcon} />
          )}
        </TouchableOpacity>
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity
            style={[styles.friendPullIconButton, { paddingRight: verticalScale(20) }]}
            onPress={handleSharePress}
            activeOpacity={0.7}
          >
            <Image source={SHARE_ICON} style={styles.friendPullIcon} />
            {item.shares !== undefined && (
              <Text style={styles.friendPullIconText}>{item.shares}</Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.friendPullIconButton}
            onPress={handleMenuPress}
            activeOpacity={0.7}
          >
            <Image source={THREE_DOT_ICON} style={styles.friendPullIcon} />
          </TouchableOpacity>
        </View>

      </View>

      {/* Poll Actions Modal */}
      <PollActionsModal
        visible={modalVisible}
        onClose={handleCloseModal}
        onForwardToGroup={onForwardToGroup ? () => onForwardToGroup(item) : undefined}
        onNotInterested={onNotInterested ? () => onNotInterested(item) : undefined}
        onBlockUser={onBlockUser ? () => onBlockUser(item) : undefined}
        onReport={handleReportPress}
        onFavorite={() => {
          handleLikePress();
          handleCloseModal();
        }}
        isFavorite={item.isLiked}
        isMyPulls={isMyPulls || (!!item.creatorId && !!userData?.data?.user?.id && String(item.creatorId) === String(userData?.data?.user?.id))}
        onDelete={onDeletePull ? () => onDeletePull(item.id) : undefined}
      />

      {/* Report Poll Modal */}
      <ReportPollModal
        visible={reportModalVisible}
        onClose={handleCloseReportModal}
        onSubmit={handlePollReportSubmit}
      />

      {/* Share Poll Modal */}
      <SharePollModal
        visible={shareModalVisible}
        shareType="poll"
        contentId={item.id}
        onClose={handleCloseShareModal}
        onCopyLink={onCopyLink}
        onShareTo={onShareTo}
        onWhatsApp={onWhatsApp}
        onInstagram={onInstagram}
        onCopy={onCopy}
        onShareSuccess={() => onShareSuccess?.(item.id)}
      />

      {/* Pull Result Modal */}
      <PullResultModal
        visible={pullResultModalVisible}
        onClose={handleClosePullResultModal}
        pollData={item}
      />

      {/* Comments Modal */}
      <CommentsModal
        visible={commentsModalVisible}
        onClose={() => setCommentsModalVisible(false)}
        comments={pollComments}
        totalComments={item.comments}
        currentUserName={userData?.data?.user?.display_name || userData?.data?.user?.full_name || userData?.data?.user?.username || 'J'}
        currentUserAvatar={userData?.data?.user?.profile_pic ? `https://api.pullapp.net${userData.data.user.profile_pic}` : undefined}
        currentUserIsGhost={userData?.data?.user?.is_ghost_mode || false}
        currentUserId={userData?.data?.user?.id ? String(userData.data.user.id) : undefined}
        onSendComment={handleSendComment}
        onReply={handleReplyComment}
        onLike={handleLikeComment}
        onDeleteComment={handleDeleteComment}
        onReportComment={handleReportComment}
        onUserProfilePress={handleUserProfilePress}
        onBlockUser={(userId) => {
          if (userId) {
            onBlockUser?.({ ...item, creatorId: userId });
            // Wait for internal SafetyModal in CommentsModal to finish closing
            setTimeout(() => {
              setCommentsModalVisible(false);
            }, 600);
          }
        }}
        onUnblockUser={(userId) => {
          if (userId) {
            onUnblockUser?.({ ...item, creatorId: userId });
            // Wait for internal SafetyModal in CommentsModal to finish closing
            setTimeout(() => {
              setCommentsModalVisible(false);
            }, 600);
          }
        }}
        onReportUser={(userId, reason) => {
          onReport?.(item, reason);
        }}
        pullCreatorId={item.creatorId ? String(item.creatorId) : undefined}
      />

      <SafetyModal
        isVisible={!!safetyTarget}
        onClose={() => setSafetyTarget(null)}
        onBlock={handleBlockAction}
        onReport={handleReportAction}
        userName={safetyTarget?.userName}
      />

      <ReportPollModal
        visible={!!reportTarget}
        onClose={() => setReportTarget(null)}
        onSubmit={handleUserReportSubmit}
        type="user"
        userName={reportTarget?.userName}
      />
    </TouchableOpacity>
  );
};

const PollCard = memo(PollCardComponent);

export default PollCard;
