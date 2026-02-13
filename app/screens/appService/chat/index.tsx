import React, { useState, useCallback, useRef, useContext, useEffect } from 'react';
import { View, StyleSheet, StatusBar, Platform, Alert } from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import ImagePicker from 'react-native-image-crop-picker';
import LinearGradient from 'react-native-linear-gradient';
import ChatView, { ChatMessage } from './components/ChatView';
import ChatMenuModal from './components/ChatMenuModal';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { UserContext } from '../../../utils/UserContext';
import { useChatSocket, SocketMessage } from '../../../utils/useChatSocket';

const ChatScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const flatListRef = useRef<any>(null);

  // Get contact info from route params
  const routeParams = (route.params as any) || {};
  const contactName = routeParams.contactName || 'User';
  const contactStatus = routeParams.contactStatus || '';
  const contactAvatar = routeParams.contactAvatar || null;
  const contactId = routeParams.contactId || ''; // User ID for profile fetching
  const roomIdFromParams = routeParams.roomId;
  const roomId = roomIdFromParams || contactId; // Room ID for WebSocket and messages, fallback to contactId for backward compatibility
  const isGroupChat = routeParams.isGroupChat || false; // Check if it's a group chat
  const groupId = routeParams.groupId || null;

  console.log('ChatScreen Navigation Resolved IDs:', {
    contactId,
    roomId,
    roomIdSource: roomIdFromParams ? 'routeParams.roomId' : 'fallback_to_contactId',
    isGroupChat,
    name: contactName
  });


  const { userData }: any = useContext(UserContext);
  const userDataRef = useRef(userData);

  console.log('ChatScreen FULL Route Params:', JSON.stringify(route.params, null, 2));
  console.log('ChatScreen Resolve IDs:', { roomId, contactId, isGroupChat });

  if (!isGroupChat && roomId === contactId && roomId !== '') {
    console.warn('⚠️ WARNING: roomId is same as contactId for direct chat. This usually indicates a navigation logic error where the user ID was passed instead of the room ID.');
    // Optional: add a tiny visual indicator or alert if in dev mode
  }

  const accessToken = userData?.data?.tokens?.access;
  const roomType = isGroupChat ? (routeParams.type === 'community' ? 'community' : 'group') : 'direct';

  useEffect(() => {
    userDataRef.current = userData;
  }, [userData]);

  const [messageText, setMessageText] = useState('');
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [typingUser, setTypingUser] = useState<string | null>(null);
  const [onlineUsers, setOnlineUsers] = useState<any[]>([]);

  // Local state for contact details to support updates
  const [currentContactName, setCurrentContactName] = useState(contactName);
  const [currentContactAvatar, setCurrentContactAvatar] = useState(contactAvatar);
  const [currentContactBio, setCurrentContactBio] = useState(contactStatus);

  useEffect(() => {
    setCurrentContactName(contactName);
    setCurrentContactAvatar(contactAvatar);
    setCurrentContactBio(contactStatus);
  }, [contactName, contactAvatar, contactStatus]);

  const fetchContactProfile = useCallback(async () => {
    if (isGroupChat || !contactId || !accessToken) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', apiEndPoints.OTHER_USER_PROFILE(contactId), null, headers);

      if (response?.status === 200) {
        // API structure: data -> profile -> { first_name, ... profile: { bio, profile_pic } }
        const outerProfile = response.data?.profile || response.data;
        const innerProfile = outerProfile?.profile || {};

        const name = outerProfile.display_name ||
          (outerProfile.first_name ? `${outerProfile.first_name} ${outerProfile.last_name || ''}`.trim() : '') ||
          outerProfile.username ||
          'User';

        const bio = innerProfile.bio || '';

        const rawAvatar = innerProfile.profile_pic || outerProfile.profile_pic;
        const avatar = rawAvatar
          ? (rawAvatar.startsWith('http') ? rawAvatar : `https://api.pullapp.net${rawAvatar}`)
          : null;

        setCurrentContactName(name);
        setCurrentContactAvatar(avatar);
        if (bio) setCurrentContactBio(bio);
      }
    } catch (error) {
      console.error('Fetch contact profile error:', error);
    }
  }, [contactId, isGroupChat, accessToken]);

  useEffect(() => {
    fetchContactProfile();
  }, [fetchContactProfile]);

  const { isConnected, incomingMessage, sendMessage } = useChatSocket(
    roomId, // Use room ID for WebSocket connection
    accessToken,
    roomType as any
  );

  // Handle incoming real-time messages
  useEffect(() => {
    if (incomingMessage) {
      handleSocketMessage(incomingMessage);
    }
  }, [incomingMessage]);

  const handleSocketMessage = useCallback((data: SocketMessage) => {
    switch (data.type) {
      case 'message':
      case 'file_message':
        if (data.message) {
          const currentUserId = String(userDataRef.current?.data?.user?.id);
          const senderId = String(data.message.sender?.id);
          const isMe = senderId === currentUserId;

          console.log('Socket Msg:', {
            msgId: data.message.id,
            senderId,
            currentUserId,
            isMe
          });

          let senderName = 'User';
          if (isMe) {
            senderName = 'Me';
          } else if (data.message.sender) {
            const s = data.message.sender;
            senderName = s.display_name ||
              (s.first_name ? `${s.first_name} ${s.last_name || ''}`.trim() : '') ||
              s.username ||
              'User';
          }

          const newMsg: ChatMessage = {
            id: String(data.message.id),
            sender: isMe ? 'me' : 'other',
            senderName: senderName,
            message: data.message.content || '',
            timestamp: new Date(data.message.created_at).toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
              hour12: true,
            }),
            type: data.type === 'file_message' ? 'file' : 'text',
            fileUrl: data.message.file_url,
            fileType: data.message.file_type,
          };

          setMessages(prev => {
            // Check if message with same ID already exists
            if (prev.some(m => m.id === newMsg.id)) return prev;

            // If it's my message, check for optimistic update to replace
            if (isMe) {
              const tempMessageIndex = prev.findIndex(m =>
                m.id.startsWith('temp-') &&
                m.message === newMsg.message
              );

              if (tempMessageIndex !== -1) {
                // Replace temp message with real one
                const newMessages = [...prev];
                newMessages[tempMessageIndex] = newMsg;
                return newMessages;
              }
            }

            return [...prev, newMsg];
          });
          setTypingUser(null);
          setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
        }
        break;
      case 'typing':
        if (data.user?.id !== userDataRef.current?.data?.user?.id) {
          let name = data.user?.display_name || data.user?.username;
          if (!name && !isGroupChat) {
            name = currentContactName;
          }
          setTypingUser(data.is_typing ? (name || 'Someone') : null);
        }
        break;
      case 'reaction':
        if (data.message_id && data.reaction) {
          console.log('Reaction received:', data.message_id, data.reaction.emoji, data.reaction.action);
          setMessages(prev => prev.map(m => {
            if (m.id === String(data.message_id)) {
              const reactions = m.reactions || [];
              const emoji = data.reaction?.emoji;
              const action = data.reaction?.action;

              if (action === 'added') {
                const existing = reactions.find(r => r.emoji === emoji);
                if (existing) {
                  return { ...m, reactions: reactions.map(r => r.emoji === emoji ? { ...r, count: r.count + 1 } : r) };
                } else {
                  return { ...m, reactions: [...reactions, { emoji: emoji!, count: 1 }] };
                }
              } else if (action === 'removed') {
                return { ...m, reactions: reactions.map(r => r.emoji === emoji ? { ...r, count: Math.max(0, r.count - 1) } : r).filter(r => r.count > 0) };
              }
            }
            return m;
          }));
        }
        break;
      case 'edit_message':
      case 'message_edited':
        if (data.message_id && data.content) {
          setMessages(prev => prev.map(m =>
            m.id === String(data.message_id) ? { ...m, message: data.content! } : m
          ));
        }
        break;
      case 'delete_message':
      case 'message_deleted':
        setMessages(prev => prev.filter(m => m.id !== String(data.message_id)));
        break;
      case 'user_joined':
        if (data.user) {
          setOnlineUsers(prev => {
            if (prev.some(u => u.id === data.user.id)) return prev;
            return [...prev, data.user];
          });
          console.log('User joined:', data.user.display_name || data.user.username);
        }
        break;
      case 'user_left':
        if (data.user) {
          setOnlineUsers(prev => prev.filter(u => u.id !== data.user.id));
          console.log('User left:', data.user.display_name || data.user.username);
        }
        break;
    }
  }, [isGroupChat, currentContactName]);

  const fetchOnlineUsers = useCallback(async () => {
    const token = userDataRef.current?.data?.tokens?.access;
    if (!token || !roomId) return;

    try {
      const headers = { Authorization: `Bearer ${token}` };
      const response = await apiCall(
        'GET',
        apiEndPoints.GET_ROOM_ONLINE_USERS(roomType, roomId), // Use roomId for API call
        null,
        headers
      );

      if (response?.status === 200) {
        setOnlineUsers(response.data?.online_users || response.data || []);
      }
    } catch (error) {
      console.error('Fetch online users error:', error);
    }
  }, [roomId, roomType]);

  const fetchMessageHistory = useCallback(async (pageNum = 1) => {
    const token = userDataRef.current?.data?.tokens?.access;
    if (!token || !roomId) return;

    try {
      setIsLoading(true);
      const headers = { Authorization: `Bearer ${token}` };

      const response = await apiCall(
        'GET',
        apiEndPoints.GET_ROOM_MESSAGES(roomType, roomId, pageNum), // Use roomId for API call
        null,
        headers
      );

      if (response?.status === 200) {
        setIsInitialLoading(false);
        const apiMessages = response.data?.messages || response.data?.results || [];
        const mappedMessages = apiMessages.map((msg: any) => {
          const isMe = msg.sender?.id === userDataRef.current?.data?.user?.id;

          let senderName = 'User';
          if (isMe) {
            senderName = 'Me';
          } else if (msg.sender) {
            const s = msg.sender;
            senderName = s.display_name ||
              (s.first_name ? `${s.first_name} ${s.last_name || ''}`.trim() : '') ||
              s.username ||
              'User';
          }

          return {
            id: String(msg.id),
            sender: isMe ? 'me' : 'other',
            senderName: senderName,
            message: msg.content || msg.text || '',
            timestamp: new Date(msg.created_at).toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
              hour12: true,
            }),
            type: msg.file_url ? 'file' : 'text',
            fileUrl: msg.file_url,
            fileType: msg.file_type,
            reactions: msg.reactions || [],
            is_pinned: msg.is_pinned || false,
          };
        }).reverse();

        if (pageNum === 1) {
          setMessages(mappedMessages);
          // TODO: Handle pinned_messages if ChatView supports them
          setTimeout(() => {
            flatListRef.current?.scrollToEnd({ animated: false });
          }, 100);
        } else {
          setMessages(prev => [...mappedMessages, ...prev]);
        }

        const hasMoreData = response.data?.has_more !== undefined ? response.data.has_more : mappedMessages.length > 0;
        setHasMore(hasMoreData);
        setPage(pageNum);
      }
    } catch (error) {
      console.error('Fetch message history error:', error);
      setIsInitialLoading(false);
    } finally {
      setIsLoading(false);
    }
  }, [roomId, roomType]);

  const loadMore = useCallback(() => {
    if (!isLoading && hasMore) {
      fetchMessageHistory(page + 1);
    }
  }, [isLoading, hasMore, page, fetchMessageHistory]);

  useFocusEffect(
    useCallback(() => {
      fetchMessageHistory();
      fetchOnlineUsers();
    }, [fetchMessageHistory, fetchOnlineUsers])
  );

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleMenuPress = useCallback(() => {
    setMenuModalVisible(true);
  }, []);

  const handleCloseMenuModal = useCallback(() => {
    setMenuModalVisible(false);
  }, []);

  // Menu action handlers for Group Chat
  const handleGroupInfo = useCallback(() => {
    console.log('Group Info pressed');
    // @ts-ignore
    navigation.navigate('GroupInfo', {
      groupId: groupId,
      groupName: contactName,
      groupStatus: contactStatus,
      groupAvatar: contactAvatar,
    });
  }, [navigation, groupId, contactName, contactStatus, contactAvatar]);

  const handleSearch = useCallback(() => {
    console.log('Search pressed');
    showCustomAlertMessage('Info', 'Search in chat feature coming soon', 'info');
  }, []);

  const handleAddMembers = useCallback(() => {
    console.log('Add Members pressed');
    // @ts-ignore
    navigation.navigate('NewGroup', {
      existingGroupId: groupId,
      isAddingMembers: true,
    });
  }, [navigation, groupId]);

  const handleClearChat = useCallback(async () => {
    if (!roomId) return;

    Alert.alert(
      'Clear Chat',
      'Are you sure you want to clear all messages in this chat?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            try {
              const token = userDataRef.current?.data?.tokens?.access;
              if (!token) return;

              const headers = { Authorization: `Bearer ${token}` };
              const endpoint = isGroupChat
                ? apiEndPoints.DIRECT_CHAT_CLEAR(roomId) // Fallback or check if group clear exists
                : apiEndPoints.DIRECT_CHAT_CLEAR(roomId);

              const response = await apiCall(
                'POST',
                endpoint,
                null,
                headers
              );

              if (response?.status === 200 || response?.status === 201) {
                setMessages([]);
                showCustomAlertMessage('Success', 'Chat cleared successfully', 'success');
              } else {
                showCustomAlertMessage('Error', 'Failed to clear chat', 'danger');
              }
            } catch (error) {
              console.error('Clear chat error:', error);
              showCustomAlertMessage('Error', 'An error occurred while clearing chat', 'danger');
            }
          },
        },
      ]
    );
  }, [roomId, isGroupChat]);

  const handleLeaveGroup = useCallback(() => {
    console.log('Leave Group pressed');
    showCustomAlertMessage('Info', 'Leave group feature coming soon', 'info');
    // TODO: Implement leave group functionality
  }, []);

  // Menu action handlers for 1-1 Chat
  const handleViewProfile = useCallback(() => {
    console.log('View Profile pressed');
    // @ts-ignore
    navigation.navigate('OtherUserPofile', {
      userId: contactId,
      userName: contactName,
    });
  }, [navigation, contactId, contactName]);

  const handleBlockUser = useCallback(() => {
    console.log('Block User pressed');
    showCustomAlertMessage('Info', 'Block user feature coming soon', 'info');
    // TODO: Implement block user functionality
  }, []);

  const handleMessageTextChange = useCallback((text: string) => {
    setMessageText(text);
  }, []);

  const handleSendMessage = useCallback((replyToId?: string | number, attachment?: { url: string, type: 'image' | 'file' }) => {
    if ((!messageText.trim() && !attachment) || !isConnected) return;

    const payload: SocketMessage = attachment
      ? {
        type: 'file_message',
        file_url: attachment.url,
        file_type: attachment.type,
      }
      : {
        type: 'message',
        content: messageText.trim(),
        reply_to_id: replyToId,
      };

    sendMessage(payload);

    // Optimistic update for text
    if (!attachment) {
      const tempId = `temp-${Date.now()}`;
      const newMessage: ChatMessage = {
        id: tempId,
        sender: 'me',
        senderName: 'Me',
        message: messageText.trim(),
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }),
      };

      setMessages(prev => [...prev, newMessage]);
      setMessageText('');
      sendMessage({ type: 'typing', is_typing: false });
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    }
  }, [messageText, isConnected, sendMessage]);

  const handleTyping = useCallback((text: string) => {
    setMessageText(text);
    if (text.length > 0 && !isTyping) {
      setIsTyping(true);
      sendMessage({ type: 'typing', is_typing: true });
    } else if (text.length === 0 && isTyping) {
      setIsTyping(false);
      sendMessage({ type: 'typing', is_typing: false });
    }
  }, [isTyping, sendMessage]);

  const handleFileUpload = async (file: any) => {
    if (!userDataRef.current?.data?.tokens?.access) return;

    try {
      setIsLoading(true); // Or use a separate upload loading state
      const formData = new FormData();

      const fileName = file.filename || file.path.split('/').pop() || `image_${Date.now()}.jpg`;
      const fileType = file.mime || 'image/jpeg';

      const photo = {
        uri: Platform.OS === 'ios' ? file.path.replace('file://', '') : file.path,
        type: fileType,
        name: fileName,
      };

      // @ts-ignore
      formData.append('file', photo);

      const headers = {
        Authorization: `Bearer ${userDataRef.current.data.tokens.access}`,
        'Content-Type': 'multipart/form-data',
      };

      // Assuming the upload endpoint returns { url: '...' } or { file_url: '...' }
      const response = await apiCall('POST', apiEndPoints.CHAT_MEDIA_UPLOAD, formData, headers);

      if (response?.status === 200 || response?.status === 201) {
        const fileUrl = response.data?.url || response.data?.file_url || response.data?.file;
        if (fileUrl) {
          // Ensure URL is absolute if needed, but assuming backend returns full or relative correctly
          // If relative, prepend BASEURL, but normally chat expects full URL or handling in ChatView
          // For now assume logic handles it or backend returns full. 
          // If ChatView renders it, it usually expects full URL.
          // Let's check ChatView: <Image source={{ uri: item.fileUrl }} ... />
          // So it likely needs full URL.
          const fullUrl = fileUrl.startsWith('http') ? fileUrl : `https://api.pullapp.net${fileUrl}`;

          handleSendMessage(undefined, { url: fullUrl, type: 'image' });
        } else {
          showCustomAlertMessage('Error', 'Failed to get file URL', 'danger');
        }
      } else {
        showCustomAlertMessage('Error', 'Failed to upload image', 'danger');
      }
    } catch (error) {
      console.error('File upload error:', error);
      showCustomAlertMessage('Error', 'Failed to upload image', 'danger');
    } finally {
      setIsLoading(false);
    }
  };

  const openCamera = async () => {
    try {
      const image = await ImagePicker.openCamera({
        width: 800,
        height: 800,
        cropping: true,
        mediaType: 'photo',
      });
      handleFileUpload(image);
    } catch (error: any) {
      if (error.code !== 'E_PICKER_CANCELLED') {
        console.log('Camera error:', error);
      }
    }
  };

  const openGallery = async () => {
    try {
      const image = await ImagePicker.openPicker({
        width: 800,
        height: 800,
        cropping: true,
        mediaType: 'photo',
      });
      handleFileUpload(image);
    } catch (error: any) {
      if (error.code !== 'E_PICKER_CANCELLED') {
        console.log('Gallery error:', error);
      }
    }
  };

  const handlePlusPress = useCallback(() => {
    Alert.alert(
      'Send Attachment',
      'Choose an option',
      [
        {
          text: 'Camera',
          onPress: () => openCamera(),
        },
        {
          text: 'Gallery',
          onPress: () => openGallery(),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  }, []);

  // Message long press handlers
  const handleMessageLongPress = useCallback((message: ChatMessage) => {
    console.log('Message long pressed:', message.id);
  }, []);

  const handleCopyMessage = useCallback((message: ChatMessage) => {
    console.log('Copy message:', message.id);
    if (message.message) {
      Clipboard.setString(message.message);
      showCustomAlertMessage('Success', 'Message copied to clipboard', 'success');
    }
  }, []);

  const handleForwardMessage = useCallback((message: ChatMessage) => {
    console.log('Forward message:', message.id);
    showCustomAlertMessage('Info', 'Forward message feature coming soon', 'info');
  }, []);

  const handleDeleteMessage = useCallback(async (message: ChatMessage) => {
    console.log('Delete message:', message.id);
    const token = userDataRef.current?.data?.tokens?.access;
    if (!token) return;

    try {
      const headers = { Authorization: `Bearer ${token}` };
      const body = {
        message_ids: [parseInt(message.id)]
      };

      const response = await apiCall('POST', apiEndPoints.CHAT_MESSAGES_DELETE, body, headers);

      if (response?.status === 200 || response?.status === 204) {
        setMessages((prev) => prev.filter((msg) => msg.id !== message.id));
        showCustomAlertMessage('Success', 'Message deleted', 'success');
      } else {
        showCustomAlertMessage('Error', 'Failed to delete message', 'danger');
      }
    } catch (error) {
      console.error('Delete message error:', error);
      showCustomAlertMessage('Error', 'An error occurred while deleting message', 'danger');
    }
  }, []);

  const handleReplyMessage = useCallback((message: ChatMessage) => {
    console.log('Reply to message:', message.id);
    // TODO: Implement reply functionality
    showCustomAlertMessage('Info', 'Reply feature coming soon', 'info');
  }, []);

  const handleStarMessage = useCallback((message: ChatMessage) => {
    console.log('Star message:', message.id);
    // This could also be a socket message or REST call if backend supports it
    showCustomAlertMessage('Info', 'Star feature coming soon', 'info');
  }, []);

  const handlePinMessage = useCallback(async (message: ChatMessage) => {
    console.log('Pin/Unpin message:', message.id, 'currently pinned:', message.is_pinned);
    const token = userDataRef.current?.data?.tokens?.access;
    if (!token) return;

    try {
      const headers = { Authorization: `Bearer ${token}` };
      const method = message.is_pinned ? 'DELETE' : 'POST';
      const response = await apiCall(method, apiEndPoints.MESSAGE_PIN(message.id), null, headers);

      if (response?.status === 200 || response?.status === 204 || response?.status === 201) {
        setMessages(prev => prev.map(m =>
          m.id === message.id ? { ...m, is_pinned: !m.is_pinned } : m
        ));
        showCustomAlertMessage('Success', message.is_pinned ? 'Message unpinned' : 'Message pinned', 'success');
      } else {
        showCustomAlertMessage('Error', `Failed to ${message.is_pinned ? 'unpin' : 'pin'} message`, 'danger');
      }
    } catch (error) {
      console.error('Pin/Unpin message error:', error);
      showCustomAlertMessage('Error', 'An error occurred', 'danger');
    }
  }, []);

  const handleReaction = useCallback((message: ChatMessage, emoji: string) => {
    if (!isConnected) return;
    sendMessage({
      type: 'reaction',
      message_id: message.id,
      emoji: emoji,
    });
  }, [isConnected, sendMessage]);

  const handleEditMessage = useCallback((messageId: string, newContent: string) => {
    if (!isConnected) return;
    sendMessage({
      type: 'edit_message',
      message_id: messageId,
      content: newContent,
    });
    setMessages(prev => prev.map(m => m.id === messageId ? { ...m, message: newContent } : m));
  }, [isConnected, sendMessage]);

  const handleInfoMessage = useCallback((message: ChatMessage) => {
    console.log('Info message:', message.id);
    showCustomAlertMessage('Info', `Message sent at ${message.timestamp}`, 'info');
  }, []);

  const getDisplayStatus = () => {
    if (isGroupChat) {
      return onlineUsers.length > 0 ? `${onlineUsers.length} online` : (currentContactBio || 'No bio available');
    } else {
      const isOnline = onlineUsers.some(u => String(u.id) === String(contactId));
      return isOnline ? 'Online' : (currentContactBio || 'No bio available');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.safeArea}>
          <ChatView
            contactName={currentContactName}
            contactStatus={getDisplayStatus()} // Could also fetch status/bio if needed
            contactAvatar={currentContactAvatar}
            messages={messages}
            messageText={messageText}
            onBack={handleBack}
            onMenuPress={handleMenuPress}
            onMessageTextChange={handleTyping}
            onSendMessage={() => handleSendMessage()}
            onPlusPress={handlePlusPress}
            flatListRef={flatListRef}
            onMessageLongPress={handleMessageLongPress}
            onCopyMessage={handleCopyMessage}
            onForwardMessage={handleForwardMessage}
            onDeleteMessage={handleDeleteMessage}
            onReplyMessage={handleReplyMessage}
            onStarMessage={handleStarMessage}
            onPinMessage={handlePinMessage}
            onReaction={handleReaction}
            onEditMessage={handleEditMessage}
            onInfoMessage={handleInfoMessage}
            typingUser={typingUser}
            onLoadMore={loadMore}
            isLoadingMore={isLoading}
            isInitialLoading={isInitialLoading}
            pinnedMessages={messages.filter(m => m.is_pinned)}
          />

          {/* Chat Menu Modal */}
          <ChatMenuModal
            visible={menuModalVisible}
            onClose={handleCloseMenuModal}
            isGroupChat={isGroupChat}
            onGroupInfo={isGroupChat ? handleGroupInfo : undefined}
            onSearch={isGroupChat ? handleSearch : undefined}
            onAddMembers={isGroupChat ? handleAddMembers : undefined}
            onClearChat={handleClearChat}
            onLeaveGroup={isGroupChat ? handleLeaveGroup : undefined}
            onViewProfile={!isGroupChat ? handleViewProfile : undefined}
            onBlockUser={!isGroupChat ? handleBlockUser : undefined}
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

export default ChatScreen;

