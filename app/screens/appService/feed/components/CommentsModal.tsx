import React, { useState, useCallback, useMemo, memo, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  FlatList,
  TextInput,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  Keyboard,
  Animated,
  Pressable,
  Alert,
} from 'react-native';
import Modal from 'react-native-modal';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Dimensions } from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
import { COMMENT_NOTIFY_ICON, SIDEBAR_CLOSE_ICON, REPLY_COMMENT_ICON, UNHEART_COMMENT_ICON, HEART_COMMENT_ICON, SHARE_ICON, SEND_ICON, COMMENT_ICON, ACCOUNT_CIRCLE_ICON } from '../../../../theme/constantImages';
import GhostUserIcon from '../../../../components/GhostUserIcon';
import BlurredText from '../../../../components/BlurredText';
import SafetyModal from '../../../../components/SafetyModal';
import ReportPollModal from '../../../../components/ReportPollModal';
import { DimensionsScale } from '../../../../theme/Dimensions';

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  text: string;
  date: string;
  likes: number;
  replies?: Comment[];
  isLiked?: boolean;
  isGhost?: boolean;
  isBlocked?: boolean;
}

interface CommentsModalProps {
  visible: boolean;
  onClose: () => void;
  comments: Comment[];
  totalComments: number;
  currentUserAvatar?: string;
  currentUserName?: string;
  onSendComment?: (text: string) => void;
  onReply?: (commentId: string, text: string) => void;
  onLike?: (commentId: string) => void;
  onUserProfilePress?: (userId: string, userName: string) => void;
  onBlockUser?: (userId: string) => void;
  onUnblockUser?: (userId: string) => void;
  onReportUser?: (userId: string, reason: string) => void;
  onDeleteComment?: (commentId: string) => void;
  onReportComment?: (commentId: string, reason: string) => void;
  currentUserIsGhost?: boolean;
  currentUserId?: string;
  pullCreatorId?: string;
}

interface CommentItemProps {
  comment: Comment;
  level?: number;
  isExpanded: boolean;
  onToggleReplies: (id: string) => void;
  onReply: (id: string, name: string) => void;
  onLike: (id: string) => void;
  onUserProfilePress?: (userId: string, userName: string) => void;
  onSafetyPress?: (userId: string, userName: string, isBlocked?: boolean) => void;
  onLongPress?: (comment: Comment) => void;
  currentUserId?: string;
  currentUserName?: string;
}

const CommentItem = memo<CommentItemProps>(({
  comment,
  level = 0,
  isExpanded,
  onToggleReplies,
  onReply,
  onLike,
  onUserProfilePress,
  onSafetyPress,
  onLongPress,
  currentUserId,
  currentUserName,
}) => {
  const hasReplies = comment.replies && comment.replies.length > 0;
  const showReplies = hasReplies && isExpanded;
  const isLiked = comment.isLiked || false;
  return (
    <View style={styles.commentItemWrapper}>
      <View style={styles.commentContainer}>
        {/* Indented content area */}
        <Pressable
          onLongPress={() => onLongPress?.(comment)}
          delayLongPress={500}
          style={[
            styles.commentMainContent,
            level > 0 && { marginLeft: scale(32 * level), marginTop: verticalScale(12) }
          ]}
        >
          {/* Avatar */}
          <TouchableOpacity
            style={[
              styles.commentAvatar,
              level > 0 && { width: scale(28), height: scale(28), borderRadius: scale(14) }
            ]}
            onPress={() => {
              if (comment.isGhost) {
                if (String(comment.userId) !== String(currentUserId)) {
                  onSafetyPress?.(comment.userId, "Ghost User", comment.isBlocked);
                }
              } else {
                onUserProfilePress?.(comment.userId, comment.userName);
              }
            }}
            activeOpacity={0.7}
          >
            {comment.isGhost ? (
              <GhostUserIcon size={level > 0 ? scale(28) : scale(32)} />
            ) : comment.userAvatar ? (
              <Image
                source={{ uri: comment.userAvatar }}
                style={{ width: '100%', height: '100%', borderRadius: 100 }}
                resizeMode="cover"
              />
            ) : (
              <View style={{
                width: '100%',
                height: '100%',
                borderRadius: 100,
                backgroundColor: '#3a4a5c',
                justifyContent: 'center',
                alignItems: 'center'
              }}>
                <Text style={{
                  color: '#ffffff',
                  fontSize: moderateScale(level > 0 ? 10 : 12),
                  fontFamily: Fonts.semiBold,
                  fontWeight: '600'
                }}>
                  {(() => {
                    // If it's the current user, prioritize currentUserName to ensure "EE" shows if that's what's in their profile
                    const nameToUse = (String(comment.userId) === String(currentUserId) && currentUserName)
                      ? currentUserName
                      : comment.userName;

                    if (!nameToUse) return 'U';
                    const trimmedName = nameToUse.trim();
                    return trimmedName.includes(' ')
                      ? trimmedName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
                      : trimmedName.slice(0, 2).toUpperCase();
                  })()}
                </Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Text content area */}
          <View style={styles.commentContent}>
            {(() => {
              // Robust check for ghost or blocked status
              const normalizedName = (comment.userName || '').toLowerCase().replace(/[\s\u00A0]/g, ' ');
              const isGhostOrBlocked = comment.isGhost ||
                comment.isBlocked ||
                normalizedName.includes('ghost');

              const displayText = comment.isBlocked ? "Blocked User" : "Ghost User";

              return (
                <>
                  <View style={styles.commentHeader}>
                    {isGhostOrBlocked ? (
                      <TouchableOpacity
                        onPress={() => {
                          if (String(comment.userId) !== String(currentUserId)) {
                            onSafetyPress?.(comment.userId, displayText, comment.isBlocked);
                          }
                        }}
                        activeOpacity={0.7}
                      >
                        <BlurredText
                          text={displayText}
                          style={[styles.commentName, { flex: 0 }]}
                        />
                      </TouchableOpacity>
                    ) : (
                      <Text
                        style={styles.commentName}
                        numberOfLines={1}
                        ellipsizeMode="tail"
                        onPress={() => onUserProfilePress?.(comment.userId, comment.userName)}
                      >
                        {comment.userName}
                      </Text>
                    )}
                  </View>
                  <Text style={styles.commentText}>{comment.text}</Text>
                </>
              );
            })()}

            <View style={styles.commentFooter}>
              <Text style={styles.commentDate}>{comment.date}</Text>
              <TouchableOpacity
                style={styles.replyButton}
                onPress={() => onReply(comment.id, comment.userName)}
                activeOpacity={0.7}
              >
                <Text style={styles.replyButtonText}>Reply</Text>
              </TouchableOpacity>
            </View>

            {/* View/Hide Replies Link - Keep inside content for logical grouping */}
            {hasReplies && (
              <TouchableOpacity
                style={styles.viewRepliesButton}
                onPress={() => onToggleReplies(comment.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.viewRepliesText}>
                  {isExpanded ? '— Hide replies' : `— View ${comment.replies?.length} more replies`}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </Pressable>

        {/* Heart Icon - Guaranteed alignment at the far right of the full-width container */}
        <TouchableOpacity
          style={[
            styles.likeContainer,
            level > 0 && { marginTop: verticalScale(12) }
          ]}
          onPress={() => onLike(comment.id)}
          activeOpacity={0.7}
        >
          <Image
            source={isLiked ? HEART_COMMENT_ICON : UNHEART_COMMENT_ICON}
            style={[styles.likeIcon, { tintColor: isLiked ? '#FF3B30' : '#9ca3af' }]}
            resizeMode="contain"
          />
          <Text style={styles.likeCount}>{comment.likes}</Text>
        </TouchableOpacity>
      </View>

      {/* Recursive Replies - Move outside commentContainer to preserve width for children */}
      {showReplies && comment.replies && comment.replies.length > 0 && (
        <View style={styles.repliesWrapper}>
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              level={level + 1}
              isExpanded={false}
              onToggleReplies={onToggleReplies}
              onReply={onReply}
              onLike={onLike}
              onUserProfilePress={onUserProfilePress}
              onSafetyPress={onSafetyPress}
              onLongPress={onLongPress}
              currentUserId={currentUserId}
              currentUserName={currentUserName}
            />
          ))}
        </View>
      )}
    </View>
  );
});

const CommentsModalInner = ({
  visible,
  onClose,
  comments,
  totalComments,
  currentUserAvatar,
  currentUserName = 'J',
  onSendComment,
  onReply,
  onLike,
  onUserProfilePress,
  onBlockUser,
  onUnblockUser,
  onReportUser,
  onDeleteComment,
  onReportComment,
  currentUserIsGhost,
  currentUserId,
  pullCreatorId,
}: CommentsModalProps) => {
  const modalHeight = useRef(new Animated.Value(SCREEN_HEIGHT * 0.75)).current;
  const inputRef = useRef<any>(null);
  const lastSendAtRef = useRef(0);
  const insets = useSafeAreaInsets();
  const [commentText, setCommentText] = useState('');
  const [expandedReplies, setExpandedReplies] = useState<Set<string>>(new Set());
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyingToName, setReplyingToName] = useState<string | null>(null);
  const [safetyTarget, setSafetyTarget] = useState<{ userId: string, userName: string, isBlocked?: boolean } | null>(null);
  const prevVisible = useRef(visible);
  const [reportTarget, setReportTarget] = useState<{ userId: string, userName: string } | null>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [commentReportTarget, setCommentReportTarget] = useState<Comment | null>(null);

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSubscription = Keyboard.addListener(showEvent, (e) => {
      setKeyboardHeight(e.endCoordinates.height);
      Animated.timing(modalHeight, {
        toValue: SCREEN_HEIGHT * 0.45,
        duration: e.duration || 250,
        useNativeDriver: false,
      }).start();
    });

    const hideSubscription = Keyboard.addListener(hideEvent, (e) => {
      setKeyboardHeight(0);
      Animated.timing(modalHeight, {
        toValue: SCREEN_HEIGHT * 0.75,
        duration: e.duration || 250,
        useNativeDriver: false,
      }).start();
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, [modalHeight]);

  useEffect(() => {
    if (visible && !prevVisible.current) {
      // Reset state ONLY when opening from closed state
      setCommentText('');
      setReplyingTo(null);
      setReplyingToName(null);
    }
    prevVisible.current = visible;
  }, [visible]);

  const handleToggleReplies = useCallback((commentId: string) => {
    setExpandedReplies((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(commentId)) {
        newSet.delete(commentId);
      } else {
        newSet.add(commentId);
      }
      return newSet;
    });
  }, []);

  const handleSendComment = useCallback(() => {
    const now = Date.now();
    if (now - lastSendAtRef.current < 250) return; // guard duplicate fire from multiple touch events
    lastSendAtRef.current = now;

    if (commentText.trim()) {
      setCommentText('');
      if (replyingTo) {
        onReply?.(replyingTo, commentText.trim());
        setReplyingTo(null);
        setReplyingToName(null);
      } else {
        onSendComment?.(commentText.trim());
      }
      // Explicitly keep focus
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [commentText, onReply, onSendComment, replyingTo]);

  const handleReply = useCallback((commentId: string, name: string) => {
    setReplyingTo(commentId);
    setReplyingToName(name);
    // Explicitly focus input when replying
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  }, []);

  const handleCancelReply = useCallback(() => {
    setReplyingTo(null);
    setReplyingToName(null);
  }, []);

  const handleLike = useCallback((commentId: string) => {
    onLike?.(commentId);
  }, [onLike]);

  const handleSafetyPress = useCallback((userId: string, userName: string, isBlocked?: boolean) => {
    setSafetyTarget({ userId, userName, isBlocked });
  }, []);

  const handleBlockAction = useCallback(() => {
    if (safetyTarget) {
      const { userId, isBlocked } = safetyTarget;
      // 1. Close the internal SafetyModal first
      setSafetyTarget(null);

      // 2. Wait for dismissal animation before triggering parent callbacks
      setTimeout(() => {
        if (isBlocked) {
          onUnblockUser?.(userId);
        } else {
          onBlockUser?.(userId);
        }
      }, 500);
    }
  }, [safetyTarget, onBlockUser, onUnblockUser]);

  const handleReportAction = useCallback(() => {
    if (safetyTarget) {
      const target = safetyTarget;
      setSafetyTarget(null);
      // Wait for safety modal to dismiss fully before triggering report target
      // This prevents the screen from hanging due to modal conflict
      setTimeout(() => {
        setReportTarget(target);
      }, 500);
    }
  }, [safetyTarget]);

  const handleReportSubmit = useCallback((reason: string) => {
    if (commentReportTarget) {
      onReportComment?.(commentReportTarget.id, reason);
      setCommentReportTarget(null);
    } else if (reportTarget) {
      onReportUser?.(reportTarget.userId, reason);
      setReportTarget(null);
    }
  }, [reportTarget, commentReportTarget, onReportUser, onReportComment]);

  const handleCommentLongPress = useCallback((comment: Comment) => {
    const isMyComment = String(comment.userId) === String(currentUserId);
    const isPullCreator = String(currentUserId) === String(pullCreatorId);

    const options = [];
    if (isMyComment || isPullCreator) {
      options.push({
        text: 'Delete',
        onPress: () => {
          Alert.alert(
            'Delete Comment',
            'Are you sure you want to delete this comment?',
            [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Delete',
                style: 'destructive',
                onPress: () => onDeleteComment?.(comment.id)
              }
            ]
          );
        },
        style: 'destructive'
      });
    }

    if (!isMyComment) {
      options.push({
        text: 'Report',
        onPress: () => setCommentReportTarget(comment)
      });
    }

    if (options.length === 1) {
      // If only one option, trigger it directly to avoid unnecessary menu step
      options[0].onPress();
    } else if (options.length > 1) {
      Alert.alert(
        'Comment Options',
        '',
        [...options, { text: 'Cancel', style: 'cancel' }]
      );
    }
  }, [currentUserId, pullCreatorId, onDeleteComment]);

  const renderItem = useCallback(({ item }: { item: Comment }) => (
    <CommentItem
      comment={item}
      isExpanded={expandedReplies.has(item.id)}
      onToggleReplies={handleToggleReplies}
      onReply={handleReply}
      onLike={handleLike}
      onUserProfilePress={onUserProfilePress}
      onSafetyPress={handleSafetyPress}
      onLongPress={handleCommentLongPress}
      currentUserId={currentUserId}
      currentUserName={currentUserName}
    />
  ), [expandedReplies, handleToggleReplies, handleReply, handleLike, onUserProfilePress, handleSafetyPress, handleCommentLongPress, currentUserId, currentUserName]);

  const keyExtractor = useCallback((item: Comment) => item.id, []);

  return (
    <Modal
      isVisible={visible}
      style={{margin: 0}}
      statusBarTranslucent
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
      swipeDirection={['down']}
      onSwipeComplete={onClose}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      useNativeDriver
    >
      <View style={[styles.modalOverlay, { paddingBottom: keyboardHeight }]}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={onClose}
          />
          <ScrollView
            keyboardShouldPersistTaps="always"
            scrollEnabled={true}
            contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end' }}
            showsVerticalScrollIndicator={false}
          >
            <Animated.View
              style={[styles.modalContainer, { height: modalHeight }]}
            >
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.headerLeft}>
                <Image source={COMMENT_ICON} style={styles.headerIcon} />
                <View>
                  <Text style={styles.headerTitle}>Comments</Text>
                  <Text style={styles.headerSubtitle}>{totalComments} comments</Text>
                </View>
              </View>
              <Pressable
                style={styles.closeButton}
                onPress={() => {
                  Keyboard.dismiss();
                  onClose();
                }}
                onPressIn={() => {
                  Keyboard.dismiss();
                  onClose();
                }}
                onTouchEnd={() => {
                  Keyboard.dismiss();
                  onClose();
                }}
                hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
              >
                <Image source={SIDEBAR_CLOSE_ICON} style={styles.closeIcon} />
              </Pressable>
            </View>

            {/* Comments List */}
            <FlatList
              data={comments}
              renderItem={renderItem}
              keyExtractor={keyExtractor}
              style={styles.commentsList}
              contentContainerStyle={[
                styles.commentsListContent,
                { paddingBottom: verticalScale(20) }
              ]}
              showsVerticalScrollIndicator={true}
              keyboardShouldPersistTaps="always"
              initialNumToRender={10}
              maxToRenderPerBatch={10}
              windowSize={5}
              removeClippedSubviews={Platform.OS === 'android'}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyText}>No comments yet</Text>
                </View>
              }
            />

            {/* Footer Area with Send Button */}
            <View>
              {/* Replying to Indicator */}
              {replyingToName && (
                <View style={styles.replyingToIndicator}>
                  <Text style={styles.replyingToText}>
                    Replying to <Text style={{ fontWeight: 'bold' }}>{replyingToName}</Text>
                  </Text>
                  <TouchableOpacity onPress={handleCancelReply} activeOpacity={0.7}>
                    <Image source={SIDEBAR_CLOSE_ICON} style={styles.cancelReplyIcon} />
                  </TouchableOpacity>
                </View>
              )}

              {/* Input Field */}
              <View style={[
                styles.inputContainer,
                { paddingBottom: Platform.OS === 'ios' ? Math.max(insets.bottom, verticalScale(20)) : verticalScale(20) }
              ]}>
                <View style={styles.inputAvatar}>
                  {currentUserIsGhost ? (
                    <GhostUserIcon size={scale(32)} />
                  ) : currentUserAvatar ? (
                    <Image source={{ uri: currentUserAvatar }} style={styles.avatarImage} />
                  ) : (
                    <Text style={styles.inputAvatarText}>
                      {(currentUserName || 'J').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                    </Text>
                  )}
                </View>
                <TextInput
                  ref={inputRef}
                  style={styles.input}
                  placeholder={replyingToName ? `Reply to ${replyingToName}...` : "Start the conversation..."}
                  placeholderTextColor="#677489"
                  value={commentText}
                  onChangeText={setCommentText}
                  multiline
                  blurOnSubmit={false}
                  // iOS: allow other controls (send/close) to receive tap while focused
                  rejectResponderTermination={false}
                />
                <Pressable
                  style={styles.sendButton}
                  onPress={handleSendComment}
                  onPressIn={handleSendComment}
                  onTouchEnd={handleSendComment}
                  disabled={!commentText.trim()}
                  hitSlop={{ top: 25, bottom: 25, left: 15, right: 25 }}
                >
                  <Image
                    source={commentText.trim() ? SEND_ICON : SHARE_ICON}
                    style={{
                      width: verticalScale(20),
                      height: verticalScale(20),
                      tintColor: commentText.trim() ? "#0B8DE9" : "#677489",
                      opacity: commentText.trim() ? 1 : 0.5
                    }}
                  />
                </Pressable>
              </View>
            </View>
          </Animated.View>
        </ScrollView>
      </View>

      <SafetyModal
        isVisible={!!safetyTarget}
        onClose={() => setSafetyTarget(null)}
        onBlock={handleBlockAction}
        onReport={handleReportAction}
        userName={safetyTarget?.userName}
        isBlocked={safetyTarget?.isBlocked}
      />

      <ReportPollModal
        visible={!!reportTarget || !!commentReportTarget}
        onClose={() => {
          setReportTarget(null);
          setCommentReportTarget(null);
        }}
        onSubmit={handleReportSubmit}
        type={commentReportTarget ? 'comment' : 'user'}
        userName={commentReportTarget ? 'comment' : reportTarget?.userName}
      />
    </Modal >
  );
};

function CommentsModal(props: CommentsModalProps) {
  // Wrapper with fresh identity helps recover from Fast Refresh hook queue mismatch.
  return <CommentsModalInner {...props} />;
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    width: '100%',
    backgroundColor: '#121826',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    flexDirection: 'column',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(16),
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#ffffff',
    marginRight: scale(10),
    resizeMode: 'contain',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  headerSubtitle: {
    color: '#9ca3af',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    marginTop: verticalScale(2),
  },
  closeButton: {
    padding: scale(8),
  },
  closeIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#ffffff',
  },
  commentsList: {
    flex: 1,
    paddingHorizontal: scale(20),
  },
  commentsListContent: {
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(16),
  },
  commentItemWrapper: {
    width: '100%',
  },
  commentContainer: {
    flexDirection: 'row',
    marginBottom: verticalScale(5),
    paddingRight: scale(10),
    width: '100%',
  },
  commentMainContent: {
    flexDirection: 'row',
    flex: 1,
    paddingVertical: verticalScale(5)
  },
  repliesWrapper: {
    width: '100%',
  },
  replyContainer: {
    marginTop: verticalScale(12),
  },
  commentAvatar: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: '#3a4a5c',
    borderWidth: 1,
    borderColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
  },
  commentAvatarText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  commentContent: {
    flex: 1,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(4),
  },
  commentName: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    marginRight: scale(8),
    flex: 1,
  },
  commentFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(4),
  },
  commentDate: {
    color: '#9ca3af',
    fontSize: moderateScale(11),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    marginRight: scale(12),
  },
  commentText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    lineHeight: moderateScale(18),
    marginBottom: verticalScale(8),
  },
  replyButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  replyButtonText: {
    color: '#9ca3af',
    fontSize: moderateScale(11),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  viewRepliesButton: {
    marginTop: verticalScale(6),
  },
  viewRepliesText: {
    color: '#0B8DE9',
    fontSize: moderateScale(11),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  repliesContainer: {
    marginTop: verticalScale(12),
  },
  likeContainer: {
    alignItems: 'center',
    marginLeft: scale(8),
    justifyContent: 'flex-start',
    paddingTop: verticalScale(2),
  },
  likeIcon: {
    width: scale(18),
    height: scale(18),
    marginBottom: verticalScale(2),
  },
  likeCount: {
    color: '#9ca3af',
    fontSize: moderateScale(11),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(12),
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: '#121826',
  },
  inputAvatar: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: '#3a4a5c',
    borderWidth: 1,
    borderColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: scale(16),
  },
  inputAvatarText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  input: {
    flex: 1,
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    backgroundColor: 'transparent',
    borderRadius: moderateScale(20),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(15),
    maxHeight: verticalScale(80),
  },
  sendButton: {
    marginLeft: scale(8),
    padding: scale(8),
  },
  sendIcon: {
    color: '#0B8DE9',
    fontSize: moderateScale(18),
  },
  emptyContainer: {
    paddingVertical: verticalScale(40),
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  replyingToIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(8),
    backgroundColor: '#1A2333',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  replyingToText: {
    color: '#9ca3af',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
  },
  cancelReplyIcon: {
    width: scale(16),
    height: scale(16),
    tintColor: '#9ca3af',
  },
});

export default CommentsModal;

