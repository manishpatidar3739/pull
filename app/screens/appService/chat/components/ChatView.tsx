import React, { useRef, useCallback, useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ListRenderItem,
  Keyboard,
  ImageBackground,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import {
  BACK_GREY_ICON,
  THREE_DOT_ICON,
  USER_AVATAR_ICON,
  CHAT_TAB_GROUP_ICON,
  SEND_ICON,
  COMMUNITY_ICON,
  REQUEST_ICON,
  PIN_ICON,
  DELETE_OPTION_ICON,
  CHAT_ALERT_ICON,
  CHAT_FRAME_ICON,
  SHARE_ICON,
  GROUP_ICON,
} from '../../../../theme/constantImages';
import PollCard from '../../feed/components/PollCard';
import ChatPollCard from './ChatPollCard';
import ChatProfileCard, { ChatProfileData } from './ChatProfileCard';
import { scale, verticalScale, moderateScale } from '../../../../utils/scale';
import { Fonts } from '../../../../theme/Fonts';
import ChatPlusModal from './ChatPlusModal';
import { DimensionsScale } from '../../../../theme/Dimensions';

export interface ChatMessage {
  id: string;
  sender: 'me' | 'other';
  senderName: string;
  message: string;
  timestamp: string;
  type?: 'text' | 'file' | 'poll' | 'system' | 'profile';
  fileUrl?: string;
  fileType?: 'image' | 'file';
  pollData?: any;
  poll?: any;
  profileData?: ChatProfileData;
  reactions?: { emoji: string, count: number }[];
  is_pinned?: boolean;
  isRead?: boolean;
  is_edited?: boolean;
  is_shared_pull?: boolean;
  is_shared_profile?: boolean;
  createdAt?: string;
}

interface ChatViewProps {
  contactName: string;
  contactStatus: string;
  contactAvatar: string | null;
  messages: ChatMessage[];
  messageText: string;
  onBack: () => void;
  onMenuPress: () => void;
  onMessageTextChange: (text: string) => void;
  onSendMessage: () => void;
  onPlusPress: () => void;
  flatListRef?: any;
  onMessageLongPress?: (message: ChatMessage) => void;
  onCopyMessage?: (message: ChatMessage) => void;
  onForwardMessage?: (message: ChatMessage) => void;
  onDeleteMessage?: (message: ChatMessage) => void;
  onReplyMessage?: (message: ChatMessage) => void;
  onStarMessage?: (message: ChatMessage) => void;
  onPinMessage?: (message: ChatMessage) => void;
  onInfoMessage?: (message: ChatMessage) => void;
  onReaction?: (message: ChatMessage, emoji: string) => void;
  onEditMessage?: (messageId: string, newContent: string) => void;
  typingUser?: string | null;
  onLoadMore?: () => void;
  isLoadingMore?: boolean;
  isInitialLoading?: boolean;
  pinnedMessages?: ChatMessage[];
  onVote?: (pollId: string | number, choiceId: string | number, isChangeVote?: boolean) => void;
  onShowResults?: (message: ChatMessage) => void;
  onUnpinMessage?: (message: ChatMessage) => void;
  onToggleFavorite?: (pollId: string | number) => void;
  plusModalVisible?: boolean;
  onPlusModalClose?: () => void;
  onAttachPhoto?: () => void;
  onSendPull?: () => void;
  isCommunity?: boolean;
  isDisabledPosting?: boolean;
  roomType?: 'user' | 'group' | 'community';
  onViewProfile?: (userId: string | number) => void;
}

const ChatView: React.FC<ChatViewProps> = ({
  contactName,
  contactStatus,
  contactAvatar,
  messages,
  messageText,
  onBack,
  onMenuPress,
  onMessageTextChange,
  onSendMessage,
  onPlusPress,
  flatListRef,
  onMessageLongPress,
  onCopyMessage,
  onForwardMessage,
  onDeleteMessage,
  onReplyMessage,
  onStarMessage,
  onPinMessage,
  onInfoMessage,
  onReaction,
  onEditMessage,
  typingUser,
  onLoadMore,
  isLoadingMore,
  isInitialLoading,
  pinnedMessages,
  onVote,
  onShowResults,
  onUnpinMessage,
  onToggleFavorite,
  plusModalVisible = false,
  onPlusModalClose = () => { },
  onAttachPhoto = () => { },
  onSendPull = () => { },
  isCommunity = false,
  isDisabledPosting = false,
  roomType = 'user',
  onViewProfile,
}) => {
  const internalFlatListRef = useRef<any>(null);
  const listRef = flatListRef || internalFlatListRef;
  const [selectedMessage, setSelectedMessage] = useState<ChatMessage | null>(null);
  const [isGroupAvatarLoading, setIsGroupAvatarLoading] = useState(false);
  const loadedAvatarRef = useRef<string | null>(null);
  const isMenuOpenRef = useRef(false);
  const handleMessageLongPressRef = useRef<(message: ChatMessage) => void>(() => { });
  const prevLastMessageId = useRef<string | null>(null);

  // Reset menu state when selectedMessage changes
  useEffect(() => {
    if (!selectedMessage) {
      isMenuOpenRef.current = false;
    }
  }, [selectedMessage]);

  // Update ref when callback changes
  useEffect(() => {
    handleMessageLongPressRef.current = (message: ChatMessage) => {
      if (isMenuOpenRef.current) {
        return; // Prevent multiple long presses
      }
      isMenuOpenRef.current = true;
      setSelectedMessage(message);
      onMessageLongPress?.(message);
    };
  }, [onMessageLongPress]);

  useEffect(() => {
    if (
      contactAvatar &&
      contactAvatar !== loadedAvatarRef.current &&
      (contactAvatar.startsWith('http') || contactAvatar.startsWith('https'))
    ) {
      setIsGroupAvatarLoading(true);
    } else {
      setIsGroupAvatarLoading(false);
    }
  }, [contactAvatar]);

  // Helper function to check if contactAvatar is a valid URI
  const isValidImageUri = (uri: string | null): boolean => {
    if (!uri || typeof uri !== 'string') return false;
    const trimmedUri = uri.trim();
    if (trimmedUri === '') return false;

    // Check if it's a valid URI pattern
    // Valid patterns: http://, https://, file://, content://, data:
    const validUriPatterns = [
      /^https?:\/\//i,        // http:// or https://
      /^file:\/\//i,           // file://
      /^content:\/\//i,        // content:// (Android)
      /^data:image\//i,        // data:image/ (base64)
    ];

    return validUriPatterns.some(pattern => pattern.test(trimmedUri));
  };

  const getInitials = (name: string) => {
    if (!name || name.trim() === '') return 'AC';
    return name
      .split(' ')
      .filter(word => word.length > 0)
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const getFileNameFromUrl = (url?: string) => {
    if (!url) return '';
    const cleaned = String(url).split('?')[0];
    const rawName = cleaned.split('/').pop() || '';
    if (!rawName) return '';
    try {
      return decodeURIComponent(rawName);
    } catch {
      return rawName;
    }
  };

  const getPinnedPreviewText = (msg: ChatMessage) => {
    if (msg.type === 'file') {
      if (msg.fileType === 'image') {
        return getFileNameFromUrl(msg.fileUrl) || 'Photo';
      }
      return getFileNameFromUrl(msg.fileUrl) || 'Attachment';
    }

    if (msg.type === 'poll') return 'Poll';
    return msg.message || '';
  };

  // Handle message long press - using ref to avoid dependency issues
  const handleMessageLongPress = useCallback((message: ChatMessage) => {
    if (handleMessageLongPressRef.current) {
      handleMessageLongPressRef.current(message);
    }
  }, []);

  // Close message menu
  const closeMessageMenu = useCallback(() => {
    isMenuOpenRef.current = false;
    setSelectedMessage(null);
  }, []);

  // Handle menu actions
  const handleCopy = useCallback(() => {
    console.log('handleCopy called, selectedMessage:', selectedMessage);
    if (selectedMessage) {
      onCopyMessage?.(selectedMessage);
      closeMessageMenu();
    }
  }, [selectedMessage, onCopyMessage, closeMessageMenu]);

  const handleForward = useCallback(() => {
    if (selectedMessage) {
      onForwardMessage?.(selectedMessage);
      closeMessageMenu();
    }
  }, [selectedMessage, onForwardMessage, closeMessageMenu]);

  const handleDelete = useCallback(() => {
    if (selectedMessage) {
      onDeleteMessage?.(selectedMessage);
      closeMessageMenu();
    }
  }, [selectedMessage, onDeleteMessage, closeMessageMenu]);

  const handleReply = useCallback(() => {
    if (selectedMessage) {
      onReplyMessage?.(selectedMessage);
      closeMessageMenu();
    }
  }, [selectedMessage, onReplyMessage, closeMessageMenu]);

  const handleStar = useCallback(() => {
    if (selectedMessage) {
      onStarMessage?.(selectedMessage);
      closeMessageMenu();
    }
  }, [selectedMessage, onStarMessage, closeMessageMenu]);

  const handlePin = useCallback(() => {
    if (selectedMessage) {
      onPinMessage?.(selectedMessage);
      closeMessageMenu();
    }
  }, [selectedMessage, onPinMessage, closeMessageMenu]);

  const handleInfo = useCallback(() => {
    if (selectedMessage) {
      onInfoMessage?.(selectedMessage);
      closeMessageMenu();
    }
  }, [selectedMessage, onInfoMessage, closeMessageMenu]);

  // Scroll to bottom when keyboard shows
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        if (messages && messages.length > 0 && !selectedMessage && !isMenuOpenRef.current) {
          setTimeout(() => {
            try {
              listRef.current?.scrollToEnd({ animated: true });
            } catch (error) {
              // Ignore scroll errors
            }
          }, 100);
        }
      }
    );

    return () => {
      keyboardDidShowListener.remove();
    };
  }, [messages, selectedMessage, listRef]);

  // Helper to format date for headers: "Sun, 1 Feb"
  const formatDateHeader = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === now.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
  };

  // Render message item - stable callback to prevent crashes
  const renderMessage: ListRenderItem<ChatMessage> = useCallback(({ item, index }) => {
    const isMe = item.sender === 'me';
    const isSelected = selectedMessage?.id === item.id;
    const isSystem = item.type === 'system';

    // Date header logic
    let showDateHeader = false;
    if (index === 0) {
      showDateHeader = true;
    } else {
      const prevMessage = messages[index - 1];
      if (prevMessage && item.createdAt && prevMessage.createdAt) {
        const currentDate = new Date(item.createdAt).toDateString();
        const prevDate = new Date(prevMessage.createdAt).toDateString();
        if (currentDate !== prevDate) {
          showDateHeader = true;
        }
      }
    }

    // Snapchat-style grouping: only combine consecutive TEXT messages from same sender (never combine with polls)
    let isGrouped = false;
    const isTextMessage = !isSystem && item.type !== 'poll';
    if (isTextMessage && index > 0) {
      const prevMessage = messages[index - 1];
      if (
        prevMessage &&
        prevMessage.type !== 'system' &&
        prevMessage.type !== 'poll' &&
        prevMessage.sender === item.sender &&
        !showDateHeader
      ) {
        const prevTime = prevMessage.createdAt ? new Date(prevMessage.createdAt).getTime() : 0;
        const currTime = item.createdAt ? new Date(item.createdAt).getTime() : 0;

        if (prevTime && currTime) {
          const diffMinutes = (currTime - prevTime) / (1000 * 60);
          if (diffMinutes < 2) {
            isGrouped = true;
          }
        } else {
          isGrouped = true; // Fallback
        }
      }
    }

    // Detect if the NEXT message will be grouped with this one (to collapse bottom margin)
    let isNextGrouped = false;
    if (isTextMessage && index < messages.length - 1) {
      const nextMsg = messages[index + 1];
      const curDate = item.createdAt ? new Date(item.createdAt).toDateString() : '';
      const nextDate = nextMsg?.createdAt ? new Date(nextMsg.createdAt).toDateString() : '';
      if (
        nextMsg &&
        nextMsg.type !== 'system' &&
        nextMsg.type !== 'poll' &&
        nextMsg.sender === item.sender &&
        curDate === nextDate
      ) {
        const currTime = item.createdAt ? new Date(item.createdAt).getTime() : 0;
        const nextTime = nextMsg.createdAt ? new Date(nextMsg.createdAt).getTime() : 0;

        if (currTime && nextTime) {
          const diffMinutes = (nextTime - currTime) / (1000 * 60);
          if (diffMinutes < 2) {
            isNextGrouped = true;
          }
        } else {
          isNextGrouped = true; // Fallback
        }
      }
    }

    const messageContent = (
      <>
        {showDateHeader && (
          <View style={styles.systemMessageContainer}>
            <View style={styles.systemMessageBadge}>
              <Text style={styles.systemMessageText}>{formatDateHeader(item.createdAt)}</Text>
            </View>
          </View>
        )}

        {isSystem ? (
          <View style={styles.systemMessageContainer}>
            <View style={styles.systemMessageBadge}>
              <Text style={styles.systemMessageText}>{item.message}</Text>
            </View>
          </View>
        ) : item.type === 'poll' ? (
          <View style={[
            styles.messageItem,
            isMe ? styles.messageRight : styles.messageLeft,
            isSelected && styles.messageItemSelected,
          ]}>
            <View style={styles.messageHeader}>
              <Text style={[
                styles.senderName,
                isMe ? styles.senderNameRight : styles.senderNameLeft
              ]}>
                {item.pollData?.isAnonymous ? (isMe ? 'Me (Anonymous)' : 'Anonymous') : item.senderName}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.messageTimestamp}>{item.timestamp}</Text>
                {item.is_pinned && (
                  <Image source={PIN_ICON} style={styles.messagePinIcon} resizeMode="contain" />
                )}
              </View>
            </View>
            <View style={{ marginBottom: verticalScale(10) }}>
              <ChatPollCard
                data={{
                  id: item.poll?.id || item.pollData?.id || item.id,
                  question: item.poll?.question || item.pollData?.question || item.message.replace(/^Poll: /i, ''),
                  options: item.poll?.choices || item.poll?.options || item.pollData?.choices || item.pollData?.options || [],
                  hasVoted: item.poll?.is_voted || item.poll?.has_voted || item.pollData?.is_voted || item.pollData?.has_voted || item.poll?.selected_option_id !== undefined || item.pollData?.selected_option_id !== undefined,
                  selectedOptionId: item.poll?.selected_option_id || item.pollData?.selected_option_id,
                  totalVotes: item.poll?.totalVotes || item.poll?.total_votes || item.pollData?.totalVotes || item.pollData?.total_votes || 0,
                  isShared: !!item.poll?.isShared || !!item.pollData?.isShared,
                  commentsCount: item.poll?.commentsCount || item.pollData?.commentsCount || 0,
                  sharesCount: item.poll?.sharesCount || item.pollData?.sharesCount || 0,
                  category: item.poll?.category || item.pollData?.category || '',
                  isFavorite: item.poll?.isFavorite || item.pollData?.isFavorite || false,
                  allow_change_vote: item.poll?.allow_change_vote || item.pollData?.allow_change_vote,
                  allow_multiple_votes: item.poll?.allow_multiple_votes || item.pollData?.allow_multiple_votes,
                  votes_remaining: item.poll?.votes_remaining ?? item.pollData?.votes_remaining ?? item.votes_remaining,
                  max_votes_per_user: item.poll?.max_votes_per_user || item.pollData?.max_votes_per_user,
                  voted_choice_ids: item.poll?.voted_choice_ids || item.pollData?.voted_choice_ids,
                }}
                onVote={(pollId, optionId, isChangeVote) => onVote?.(pollId, optionId, isChangeVote)}
                onLongPress={() => onMessageLongPress?.(item)}
                onShowResults={() => onShowResults?.(item)}
                onToggleFavorite={(pollId) => onToggleFavorite?.(pollId)}
                isMe={isMe}
              />
            </View>
          </View>
        ) : item.type === 'profile' && item.profileData ? (
          <View style={[
            styles.messageItem,
            isMe ? styles.messageRight : styles.messageLeft,
            isSelected && styles.messageItemSelected,
          ]}>
            <View style={styles.messageHeader}>
              <Text style={[
                styles.senderName,
                isMe ? styles.senderNameRight : styles.senderNameLeft
              ]}>
                {item.senderName}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.messageTimestamp}>{item.timestamp}</Text>
                {item.is_pinned && (
                  <Image source={PIN_ICON} style={styles.messagePinIcon} resizeMode="contain" />
                )}
              </View>
            </View>
            <View style={{ marginBottom: verticalScale(10), width: '100%' }}>
              <ChatProfileCard
                data={item.profileData!}
                onViewProfile={onViewProfile}
                onLongPress={() => {
                  if (!isMenuOpenRef.current && handleMessageLongPressRef.current) {
                    handleMessageLongPressRef.current(item);
                  }
                }}
                isMe={isMe}
              />
            </View>
          </View>
        ) : (
          <TouchableOpacity
            style={[
              styles.messageItem,
              isMe ? styles.messageRight : styles.messageLeft,
              isSelected && styles.messageItemSelected,
              isGrouped && styles.messageItemGrouped,
              isNextGrouped && styles.messageItemFollowedByGroup,
            ]}
            onLongPress={() => {
              if (!isMenuOpenRef.current && handleMessageLongPressRef.current) {
                handleMessageLongPressRef.current(item);
              }
            }}
            activeOpacity={0.7}
            delayLongPress={500}
          >
            {!isGrouped ? (
              // First in group: show sender name + timestamp
              <View style={styles.messageHeader}>
                <Text style={[
                  styles.senderName,
                  isMe ? styles.senderNameRight : styles.senderNameLeft
                ]}>
                  {item.senderName}
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={styles.messageTimestamp}>{item.timestamp}</Text>
                  {item.is_pinned && (
                    <Image source={PIN_ICON} style={styles.messagePinIcon} resizeMode="contain" />
                  )}
                </View>
              </View>
            ) : (
              // Grouped: absolutely position the timestamp so it doesn't push the bubble down
              <View style={{ position: 'absolute', right: scale(20), top: verticalScale(4), zIndex: 1, backgroundColor: 'transparent' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  {/* DO NOT SHOW TIMESTAMP FOR GROUPED MESSAGES */}
                  {/* <Text style={styles.messageTimestamp}>{item.timestamp}</Text> */}
                  {item.is_pinned && (
                    <Image source={PIN_ICON} style={styles.messagePinIcon} resizeMode="contain" />
                  )}
                </View>
              </View>
            )}
            <View style={[
              styles.messageBubble,
              isMe ? styles.messageBubbleRight : styles.messageBubbleLeft,
              isSelected && styles.messageBubbleSelected,
              isGrouped && styles.messageBubbleGrouped,
            ]}>
              {item.type === 'file' && item.fileUrl ? (
                <View style={styles.fileContainer}>
                  {item.fileType === 'image' ? (
                    <Image source={{ uri: item.fileUrl }} style={styles.messageImage} resizeMode="cover" />
                  ) : (
                    <View style={styles.filePlaceholder}>
                      <Image source={CHAT_FRAME_ICON} style={styles.fileIcon} />
                      <Text style={styles.fileText} numberOfLines={1}>File Attachment</Text>
                    </View>
                  )}
                </View>
              ) : null}
              <Text style={styles.messageText}>
                {(() => {
                  if (!item.message) return '';

                  // If it's a file type and the message is just the URL, hide it
                  if (item.type === 'file' && item.fileUrl && (
                    item.message.trim() === item.fileUrl.trim() ||
                    /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(item.message.trim().split('?')[0])
                  )) {
                    return '';
                  }

                  // Hide generic upload placeholder under image bubbles.
                  if (item.type === 'file' && item.message.trim().toLowerCase() === 'uploaded via app') {
                    return '';
                  }

                  return item.message;
                })()}
              </Text>

              {item.reactions && item.reactions.length > 0 && (
                <View style={styles.reactionsContainer}>
                  {item.reactions.map((r, i) => (
                    <View key={i} style={styles.reactionBadge}>
                      <Text style={styles.reactionEmoji}>{r.emoji}</Text>
                      <Text style={styles.reactionCount}>{r.count}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          </TouchableOpacity>
        )}
      </>
    );

    return messageContent;
  }, [selectedMessage, messages, onVote, onMessageLongPress, onShowResults, onViewProfile]);

  return (
    <View style={styles.container}>
      {/* Overlay to close menu when tapping outside */}
      {selectedMessage && (
        <View style={styles.messageMenuOverlay} pointerEvents="box-none">
          <TouchableOpacity
            style={{ flex: 1 }}
            activeOpacity={1}
            onPress={closeMessageMenu}
          />
        </View>
      )}

      {/* Header with Gradient */}
      <LinearGradient
        colors={['#0E2A42', '#0E1928', '#0E1015']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        locations={[0, 0.5, 1]}
        style={[styles.headerGradient, { zIndex: 1000 }]}
      >
        {/* Status Bar Spacer */}
        <View style={styles.statusBarSpacer} />

        <View style={[styles.header, selectedMessage && styles.headerActionsMode]}>
          {selectedMessage ? (
            // Show action icons when message is selected
            <>
              <TouchableOpacity
                style={styles.headerActionButton}
                onPress={closeMessageMenu}
                activeOpacity={0.7}
              >
                <Image source={BACK_GREY_ICON} style={styles.headerActionIcon} />
              </TouchableOpacity>

              <View style={{ flex: 4, flexDirection: 'row', justifyContent: 'flex-end' }}>

                {/* <TouchableOpacity
                  style={styles.headerActionButton}
                  onPress={handleReply}
                  activeOpacity={0.7}
                >
                  <Image source={REPLY_COMMENT_ICON} style={styles.headerActionIcon} />
                </TouchableOpacity> */}

                <TouchableOpacity
                  style={styles.headerActionButton}
                  onPress={handleCopy}
                  activeOpacity={0.7}
                >
                  <Image source={CHAT_TAB_GROUP_ICON} style={styles.headerActionIcon} />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.headerActionButton}
                  onPress={handleDelete}
                  activeOpacity={0.7}
                >
                  <Image source={DELETE_OPTION_ICON} style={styles.headerActionIcon} />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.headerActionButton}
                  onPress={handlePin}
                  activeOpacity={0.7}
                >
                  <Image source={PIN_ICON} style={[styles.headerActionIcon, selectedMessage?.is_pinned && styles.headerActionIconUnpin]} />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.headerActionButton}
                  onPress={handleInfo}
                  activeOpacity={0.7}
                >
                  <Image source={CHAT_ALERT_ICON} style={styles.headerActionIcon} />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.headerActionButton}
                  onPress={onMenuPress}
                  activeOpacity={0.7}
                >
                  <Image source={THREE_DOT_ICON} style={styles.headerActionIcon} />
                </TouchableOpacity>
              </View>

            </>
          ) : (
            // Show normal header when no message is selected
            <>
              <TouchableOpacity
                style={styles.backButton}
                onPress={onBack}
                activeOpacity={0.7}
              >
                <Image source={BACK_GREY_ICON} style={styles.backIcon} />
              </TouchableOpacity>

              <View style={styles.headerProfileContainer}>
                {roomType === 'community' ? (
                  <View style={styles.headerAvatarCommunity}>
                    {/* <Image
                      source={COMMUNITY_ICON}
                      style={styles.communityIconBackground}
                      resizeMode="contain"
                    />
                    <View style={styles.houseShapeContainer}>
                      <View style={styles.housePhotoWrapper}>
                        {isValidImageUri(contactAvatar) ? (
                          <Image
                            source={{ uri: contactAvatar! }}
                            style={styles.houseAvatarImage}
                            resizeMode="cover"
                          />
                        ) : (
                          <Text style={[styles.headerAvatarText, { marginTop: verticalScale(8) }]}>
                            {getInitials(contactName)[0]}
                          </Text>
                        )}
                      </View>
                    </View> */}

                    <ImageBackground source={COMMUNITY_ICON} style={styles.communityIconBackground} imageStyle={{ zIndex: 1 }} >
                      <View style={styles.houseShapeContainer}>
                        <View style={styles.housePhotoWrapper}>
                          {isValidImageUri(contactAvatar) ? (
                            <Image
                              source={{ uri: contactAvatar! }}
                              style={[styles.houseAvatarImage, {
                                width: verticalScale(40),
                                height: verticalScale(30),
                                borderRadius: verticalScale(0),
                                zIndex: 1,
                                borderTopLeftRadius: verticalScale(10),
                                borderTopRightRadius: verticalScale(10),
                              }]}
                            />
                          ) : (
                            <Text style={[styles.headerAvatarText, { marginBottom: verticalScale(10), fontSize: verticalScale(12) }]}>
                              {contactName
                                .split(' ')
                                .map(word => word[0])
                                .join('')
                                .toUpperCase()
                                .substring(0, 2)}
                            </Text>
                          )}
                        </View>
                      </View>
                    </ImageBackground>

                  </View>
                ) : roomType === 'group' ? (

                  <View style={{
                    overflow: 'hidden',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <LinearGradient colors={['#4CAF50', '#2196F3']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={{
                        width: scale(45),
                        height: scale(45),
                        borderRadius: 9,
                        marginRight: moderateScale(12),
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <View style={{ width: scale(42), height: scale(42), borderRadius: verticalScale(9), backgroundColor: '#364154', justifyContent: 'center', alignItems: 'center' }}>
                        {contactAvatar && (contactAvatar.startsWith('http') || contactAvatar.startsWith('https')) ? (
                          <>
                            <Image
                              source={{ uri: contactAvatar }}
                              style={{ width: '100%', height: '100%', borderRadius: 8 }}
                              resizeMode="cover"
                              onLoad={() => {
                                loadedAvatarRef.current = contactAvatar || null;
                                setIsGroupAvatarLoading(false);
                              }}
                              onLoadEnd={() => setIsGroupAvatarLoading(false)}
                              onError={() => setIsGroupAvatarLoading(false)}
                            />
                            {isGroupAvatarLoading && (
                              <ActivityIndicator
                                style={{ position: 'absolute' }}
                                color="#ffffff"
                              />
                            )}
                          </>
                        ) : (
                          <Image source={REQUEST_ICON} style={styles.groupIcon} resizeMode="contain" />
                        )}
                      </View>
                    </LinearGradient>
                  </View>

                ) : (
                  <View style={styles.headerAvatar}>
                    {isValidImageUri(contactAvatar) ? (
                      <Image
                        source={{ uri: contactAvatar! }}
                        style={styles.headerAvatarImage}
                        resizeMode="cover"
                      />
                    ) : (
                      <Text style={styles.headerAvatarText}>
                        {getInitials(contactName)}
                      </Text>
                    )}
                  </View>
                )}
                <View style={styles.headerInfo}>
                  <Text style={styles.headerName} numberOfLines={1}>
                    {contactName || 'Unknown'}
                  </Text>
                  <Text style={styles.headerStatus} numberOfLines={1}>
                    {contactStatus || ''}
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.menuButton}
                onPress={onMenuPress}
                activeOpacity={0.7}
              >
                <Image source={THREE_DOT_ICON} style={styles.menuIcon} />
              </TouchableOpacity>

            </>
          )}
        </View>
      </LinearGradient >

      {/* Header Border */}
      < View style={styles.headerBorder} />

      {/* Pinned Messages Header List */}
      {
        pinnedMessages && pinnedMessages.length > 0 && (
          <View>
            {pinnedMessages.map((msg, index) => (
              <View
                key={`pinned-${msg.id}`}
                style={[
                  styles.pinnedHeaderContainer,
                  index < pinnedMessages.length - 1 && { borderBottomWidth: 0.5, borderBottomColor: 'rgba(58, 74, 92, 0.5)' }
                ]}
              >
                <View style={styles.pinnedHeaderAvatar}>
                  {msg.sender === 'other' && isValidImageUri(contactAvatar) ? (
                    <Image source={{ uri: contactAvatar! }} style={styles.pinnedHeaderAvatarImage} />
                  ) : (
                    <Text style={styles.pinnedHeaderAvatarText}>
                      {msg.sender === 'me' ? 'ME' : getInitials(msg.senderName)}
                    </Text>
                  )}
                </View>
                <View style={styles.pinnedHeaderContent}>
                  <Text style={styles.pinnedHeaderText} numberOfLines={1}>
                    {getPinnedPreviewText(msg)}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => onUnpinMessage?.(msg)}
                  activeOpacity={0.7}
                >
                  <Image source={PIN_ICON} style={styles.pinnedHeaderPinIcon} resizeMode="contain" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )
      }

      {/* Messages List */}
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <View style={styles.messagesContainer}>
          <FlatList
            ref={listRef}
            data={messages || []}
            renderItem={renderMessage}
            keyExtractor={(item) => item.id}
            contentContainerStyle={[
              styles.messagesList,
              (!messages || messages.length === 0) && styles.emptyMessagesList,
            ]}
            showsVerticalScrollIndicator={false}
            keyboardDismissMode="on-drag"
            keyboardShouldPersistTaps="handled"
            removeClippedSubviews={false}
            extraData={selectedMessage?.id}
            ListEmptyComponent={() => (
              isInitialLoading ? (
                <View style={styles.emptyMessagesContainer}>
                  <Text style={styles.emptyMessagesText}>Loading messages...</Text>
                </View>
              ) : (
                <View style={styles.emptyMessagesContainer}>
                  <Text style={styles.emptyMessagesText}>No messages yet</Text>
                  <Text style={styles.emptyMessagesSubtext}>Start a conversation</Text>
                </View>
              )
            )}
            ListHeaderComponent={() => (
              (isLoadingMore && !isInitialLoading) ? (
                <View style={{ padding: 10, alignItems: 'center' }}>
                  <Text style={{ color: '#9ca3af', fontSize: 12 }}>Loading older messages...</Text>
                </View>
              ) : null
            )}
            ListFooterComponent={() => (
              typingUser ? (
                <View style={{ paddingHorizontal: 16, paddingVertical: 8 }}>
                  <Text style={{ color: '#9ca3af', fontSize: 12, fontStyle: 'italic' }}>
                    {typingUser} is typing...
                  </Text>
                </View>
              ) : null
            )}
            onScroll={(event) => {
              const { contentOffset } = event.nativeEvent;
              if (contentOffset.y <= 0 && !isLoadingMore) {
                onLoadMore?.();
              }
            }}
            onContentSizeChange={(w, h) => {
              if (messages && messages.length > 0 && !selectedMessage && !isMenuOpenRef.current && !isLoadingMore) {
                const currentLastId = messages[messages.length - 1].id;
                if (currentLastId !== prevLastMessageId.current) {
                  prevLastMessageId.current = currentLastId;
                  setTimeout(() => {
                    try {
                      listRef.current?.scrollToEnd({ animated: false });
                    } catch (error) {
                      // Ignore scroll errors
                    }
                  }, 100);
                }
              }
            }}
          />
        </View>

        {/* Input Container */}
        <SafeAreaView edges={['bottom']} style={{ backgroundColor: '#364154', top: DimensionsScale.height * 0.02 }}>
          <View style={[styles.inputContainer, isDisabledPosting && { minHeight: verticalScale(50), justifyContent: 'center', backgroundColor: 'yellow' }]}>
            {isDisabledPosting ? (
              <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: verticalScale(10) }}>
                <Text style={{ color: '#9ca3af', fontSize: moderateScale(13), fontFamily: Fonts.regular, textAlign: 'center' }}>
                  Your posting privileges have been disabled in this community
                </Text>
              </View>
            ) : (
              <>
                <TouchableOpacity
                  style={styles.plusButton}
                  onPress={onPlusPress}
                  activeOpacity={0.7}
                >
                  <Text style={styles.plusIcon}>+</Text>
                </TouchableOpacity>

                <TextInput
                  style={styles.textInput}
                  placeholder="Write something"
                  placeholderTextColor="#9ca3af"
                  value={messageText}
                  onChangeText={onMessageTextChange}
                  multiline
                  maxLength={500}
                />

                <TouchableOpacity
                  style={styles.sendButton}
                  onPress={onSendMessage}
                  activeOpacity={0.7}
                  disabled={!messageText.trim()}
                >
                  <Image
                    source={messageText.trim() ? SEND_ICON : SHARE_ICON}
                    style={[styles.sendIcon, !messageText.trim() && { opacity: 0.5, tintColor: '#97A4B6' }]}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </>
            )}
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>

      <ChatPlusModal
        visible={plusModalVisible}
        onClose={onPlusModalClose}
        onAttachPhoto={onAttachPhoto}
        onSendPull={onSendPull}
      />
    </View >
  );
};

export default ChatView;

