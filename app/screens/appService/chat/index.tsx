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
import PullResultModal from '../feed/components/PullResultModal';
import { PollCardItem } from '../feed/components/PollCard';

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
  const [selectedPollForResults, setSelectedPollForResults] = useState<PollCardItem | null>(null);
  const [isPullResultModalVisible, setIsPullResultModalVisible] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [typingUser, setTypingUser] = useState<string | null>(null);
  const [onlineUsers, setOnlineUsers] = useState<any[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDisabledPosting, setIsDisabledPosting] = useState(false);
  const [plusModalVisible, setPlusModalVisible] = useState(false);

  const fetchRoomDetails = useCallback(async () => {
    if (!isGroupChat || !roomId || !accessToken) return;
    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const endpoint = roomType === 'community'
        ? apiEndPoints.COMMUNITY_DETAILS(roomId)
        : apiEndPoints.GROUP_DETAILS(roomId);

      const response = await apiCall('GET', endpoint, null, headers);
      if (response?.status === 200) {
        const roomData = response.data?.data || response.data;

        // Handle avatar refresh
        const rawAvatar = roomData.community_pic || roomData.group_pic || roomData.image || roomData.icon;
        if (rawAvatar) {
          const avatar = rawAvatar.startsWith('http') ? rawAvatar : `https://api.pullapp.net${rawAvatar}`;
          setCurrentContactAvatar(avatar);
        }

        const currentUserId = String(userData?.data?.user?.id);

        if (roomType === 'community') {
          const members = roomData.members || [];
          const myMember = members.find((m: any) => String(m.user?.id || m.id) === currentUserId);
          if (myMember) {
            setIsAdmin(myMember.role === 'admin' || myMember.role === 'creator');
            setIsDisabledPosting(!!myMember.is_disabled_posting);
          }
        } else {
          const apiAdmins = roomData.admins || [];
          const isUserAdmin = apiAdmins.some((a: any) => String(a.id) === currentUserId);
          setIsAdmin(isUserAdmin);
          setIsDisabledPosting(false); // Groups don't have mute logic in guide yet
        }
      }
    } catch (error) {
      console.error(`Fetch ${roomType} details error in ChatScreen:`, error);
    }
  }, [isGroupChat, roomId, roomType, accessToken, userData]);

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
    } catch (error: any) {
      console.error('Fetch contact profile error:', error);
      if (error?.status === 403) {
        showCustomAlertMessage('Access Denied', error.message || 'This chat is no longer accessible.', 'danger');
        navigation.goBack();
      }
    }
  }, [contactId, isGroupChat, accessToken]);

  useEffect(() => {
    fetchContactProfile();
    fetchRoomDetails();
  }, [fetchContactProfile, fetchRoomDetails]);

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

  const processingMessagesRef = useRef<Set<number>>(new Set());

  const handleMarkAsRead = useCallback(async (messageIds: number[]) => {
    const token = userDataRef.current?.data?.tokens?.access;
    if (!token || !messageIds || messageIds.length === 0) return;

    // Filter out already processing IDs
    const newIds = messageIds.filter(id => !processingMessagesRef.current.has(id));
    if (newIds.length === 0) return;

    newIds.forEach(id => processingMessagesRef.current.add(id));

    try {
      const headers = { Authorization: `Bearer ${token}` };
      const response = await apiCall(
        'POST',
        apiEndPoints.MARK_MESSAGES_READ,
        { message_ids: newIds },
        headers
      );

      if (response?.status === 200 || response?.status === 201) {
        setMessages((prev: ChatMessage[]) => prev.map((m: ChatMessage) =>
          newIds.includes(Number(m.id)) ? { ...m, isRead: true } : m
        ));
      }
    } catch (error) {
      console.error('Mark as read error:', error);
    } finally {
      // We keep them in processing for a bit to avoid re-hits while state updates propagate
      setTimeout(() => {
        newIds.forEach(id => processingMessagesRef.current.delete(id));
      }, 2000);
    }
  }, []);

  const handleSocketMessage = useCallback((data: SocketMessage) => {
    switch (data.type) {
      case 'message':
      case 'file_message':
      case 'poll':
      case 'poll_update':
      case 'system':
      case 'profile':
      case 'profile_message':
        if (data.message || data.poll || data.profile) {
          const currentUserId = String(userDataRef.current?.data?.user?.id);

          if (data.type === 'poll_update') {
            const pollData = data.poll;
            const messageId = String(data.message_id);

            setMessages((prev: ChatMessage[]) => prev.map((m: ChatMessage) => {
              if (m.id === messageId || (m.type === 'poll' && m.pollData?.id === pollData.id)) {
                return {
                  ...m,
                  pollData: {
                    ...m.pollData,
                    ...pollData,
                    // Preserve user-specific state since poll_update is broadcast to all users
                    has_voted: m.pollData?.has_voted ?? pollData.has_voted,
                    voted_choice_ids: m.pollData?.voted_choice_ids ?? pollData.voted_choice_ids,
                    selected_option_id: m.pollData?.selected_option_id ?? pollData.selected_option_id,
                    votes_remaining: m.pollData?.votes_remaining ?? pollData.votes_remaining,
                    options: pollData.choices.map((c: any) => ({
                      id: String(c.id),
                      text: c.text,
                      percentage: c.percentage,
                      voteCount: c.votes_count
                    })),
                    totalVotes: pollData.total_votes ?? pollData.choices.reduce((acc: number, c: any) => acc + (c.votes_count || 0), 0)
                  }
                };
              }
              return m;
            }));
            return;
          }

          const msgData = data.message;
          const senderId = String(msgData.sender?.id);
          const isMe = senderId === currentUserId;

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
            type: (() => {
              if (msgData.message_type === 'system' || data.type === 'system') return 'system';
              if (data.type === 'poll' || msgData.message_type === 'poll' || msgData.poll_data || (msgData.content && String(msgData.content).toLowerCase().startsWith('poll:'))) return 'poll';
              if (data.type === 'profile' || msgData.message_type === 'profile' || msgData.profile_data || data.profile || (msgData.content && (String(msgData.content).toLowerCase().startsWith('profile:') || String(msgData.content).toLowerCase().startsWith('shared a profile:')))) return 'profile';

              // Detect image URLs
              const isImageUrl = (url: string) => /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(url);
              if (msgData.message_type === 'image' || data.type === 'file_message' || (msgData.content && isImageUrl(String(msgData.content).split('?')[0]))) return 'file';

              return 'text';
            })(),
            fileUrl: (() => {
              const url = msgData.image || msgData.file_url;
              if (url) return url;
              // If content is an image URL, use it
              const isImageUrl = (u: string) => /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(u);
              if (msgData.content && isImageUrl(String(msgData.content).split('?')[0])) return String(msgData.content);
              return undefined;
            })(),
            fileType: (msgData.message_type === 'image' || msgData.file_type === 'image' || (msgData.content && /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(String(msgData.content).split('?')[0]))) ? 'image' : 'file',
            is_shared_pull: !!data.message.is_shared_pull,
            createdAt: data.message.created_at,
            pollData: (msgData.poll_data || data.poll) ? {
              id: (msgData.poll_data || data.poll).id || data.message_id || msgData.id,
              question: (msgData.poll_data || data.poll).question || data.question || msgData.content?.replace(/^Poll: /i, ''),
              options: ((msgData.poll_data || data.poll).choices || (msgData.poll_data || data.poll).options || data.choices || [])?.map((c: any, index: number) => ({
                id: c.id || index,
                text: typeof c === 'string' ? c : (c.text || c.choice_text || c.label || ''),
                percentage: c.percentage || 0,
                voteCount: c.votes_count || c.vote_count || 0,
                isVoted: c.is_voted || false
              })) || [],
              has_voted: (msgData.poll_data || data.poll).has_voted || (msgData.poll_data || data.poll).is_voted || ((msgData.poll_data || data.poll).choices || (msgData.poll_data || data.poll).options || []).some((c: any) => c.is_voted),
              selected_option_id: (msgData.poll_data || data.poll).selected_option_id || (msgData.poll_data || data.poll).voted_choice_id || ((msgData.poll_data || data.poll).choices || (msgData.poll_data || data.poll).options || []).find((c: any) => c.is_voted)?.id,
              totalVotes: (msgData.poll_data || data.poll).total_votes || ((msgData.poll_data || data.poll).choices || (msgData.poll_data || data.poll).options || []).reduce((acc: number, c: any) => acc + (c.votes_count || c.vote_count || 0), 0),
              category: (msgData.poll_data || data.poll).category?.name || (msgData.poll_data || data.poll).category_name || '',
              commentsCount: (msgData.poll_data || data.poll).total_comments || (msgData.poll_data || data.poll).comments_count || 0,
              sharesCount: (msgData.poll_data || data.poll).total_shares || (msgData.poll_data || data.poll).shares_count || 0,
              isFavorite: (msgData.poll_data || data.poll).is_liked || (msgData.poll_data || data.poll).is_favorite || false,
              isAnonymous: (msgData.poll_data || data.poll).is_anonymous || (msgData.poll_data || data.poll).created_by?.is_anonymous_poll || false,
              creatorId: String((msgData.poll_data || data.poll).created_by?.id || (msgData.poll_data || data.poll).user?.id || ''),
              isShared: !!(msgData.is_shared_pull || data.message?.is_shared_pull),
              allow_change_vote: (msgData.poll_data || data.poll).allow_change_vote,
              allow_multiple_votes: (msgData.poll_data || data.poll).allow_multiple_votes,
              votes_remaining: (msgData.poll_data || data.poll).votes_remaining ?? data.message?.votes_remaining ?? msgData.votes_remaining,
              max_votes_per_user: (msgData.poll_data || data.poll).max_votes_per_user,
              voted_choice_ids: (msgData.poll_data || data.poll).voted_choice_ids || [],
            } : null,
            profileData: (() => {
              const profile = msgData.profile_data || data.profile || msgData.shared_user || data.shared_user;
              if (profile) {
                return {
                  id: profile.id || data.message_id || msgData.id,
                  username: profile.username,
                  fullName: profile.display_name || profile.full_name || (profile.first_name ? `${profile.first_name} ${profile.last_name || ''}`.trim() : ''),
                  avatar: profile.profile_pic ? (profile.profile_pic.startsWith('http') ? profile.profile_pic : `https://api.pullapp.net${profile.profile_pic}`) : profile.avatar,
                  stats: {
                    pullsCreated: profile.total_polls_created || profile.stats?.pulls_count || profile.stats?.pulls_created || 0,
                    followers: profile.connections_count || profile.followers_count || profile.stats?.connections_count || profile.stats?.followers_count || 0,
                    votesReceived: profile.total_votes_received || profile.stats?.votes_received_count || profile.stats?.votes_received || 0,
                  }
                };
              }

              // Fallback for text-based profile shares
              if (msgData.content && (String(msgData.content).toLowerCase().startsWith('profile:') || String(msgData.content).toLowerCase().startsWith('shared a profile:'))) {
                const namePart = String(msgData.content).split(': ')[1] || 'User';
                return {
                  id: msgData.shared_user_id || data.message_id || msgData.id,
                  username: namePart.toLowerCase().replace(/\s+/g, ''),
                  fullName: namePart,
                  stats: { pullsCreated: 0, followers: 0, votesReceived: 0 }
                };
              }
              return undefined;
            })(),
          };

          setMessages((prev: ChatMessage[]) => {
            if (prev.some(m => m.id === newMsg.id)) return prev;

            if (isMe) {
              const tempMessageIndex = prev.findIndex(m =>
                m.id.startsWith('temp-') &&
                m.message === newMsg.message
              );

              if (tempMessageIndex !== -1) {
                const newMessages = [...prev];
                newMessages[tempMessageIndex] = newMsg;
                return newMessages;
              }
            }

            return [...prev, newMsg];
          });

          if (!isMe) {
            handleMarkAsRead([data.message.id]);
          }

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
          setMessages((prev: ChatMessage[]) => prev.map((m: ChatMessage) => {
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
          setMessages((prev: ChatMessage[]) => prev.map((m: ChatMessage) =>
            m.id === String(data.message_id) ? { ...m, message: data.content! } : m
          ));
        }
        break;
      case 'delete_message':
      case 'message_deleted':
        setMessages((prev: ChatMessage[]) => prev.filter((m: ChatMessage) => m.id !== String(data.message_id)));
        break;
      case 'user_joined':
        if (data.user) {
          setOnlineUsers((prev: any[]) => {
            if (prev.some(u => u.id === data.user.id)) return prev;
            return [...prev, data.user];
          });
        }
        break;
      case 'user_left':
        if (data.user) {
          setOnlineUsers((prev: any[]) => prev.filter(u => u.id !== data.user.id));
        }
        break;
    }
  }, [isGroupChat, currentContactName, handleMarkAsRead]);

  const fetchOnlineUsers = useCallback(async () => {
    const token = userDataRef.current?.data?.tokens?.access;
    if (!token || !roomId) return;

    try {
      const headers = { Authorization: `Bearer ${token}` };
      const response = await apiCall(
        'GET',
        apiEndPoints.GET_ROOM_ONLINE_USERS(roomType, roomId),
        null,
        headers
      );

      if (response?.status === 200) {
        const users = response.data?.online_users || response.data || [];
        setOnlineUsers(users.filter((u: any) => !u.is_ghost_mode));
      }

    } catch (error) {
      console.error('Fetch online users error:', error);
    }
  }, [roomId, roomType]);

  const fetchMessageHistory = useCallback(async (pageNum = 1) => {
    const token = userDataRef.current?.data?.tokens?.access;
    if (!token || !roomId) return;

    try {
      if (pageNum > 1) {
        setIsLoading(true);
      }
      const headers = { Authorization: `Bearer ${token}` };

      const response = await apiCall(
        'GET',
        apiEndPoints.GET_ROOM_MESSAGES(roomType, roomId, pageNum),
        null,
        headers
      );

      if (response?.status === 200) {
        setIsInitialLoading(false);
        const apiMessages = response.data?.messages || response.data?.results || [];
        const mappedMessages: ChatMessage[] = apiMessages.map((msg: any) => {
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
            type: (() => {
              if (msg.message_type === 'system' || msg.type === 'system') return 'system';
              if (msg.poll_data || msg.poll || msg.message_type === 'poll' || msg.type === 'poll' || (msg.content && String(msg.content).toLowerCase().startsWith('poll:'))) return 'poll';
              if (msg.profile_data || msg.profile || msg.message_type === 'profile' || msg.type === 'profile' || (msg.content && (String(msg.content).toLowerCase().startsWith('profile:') || String(msg.content).toLowerCase().startsWith('shared a profile:')))) return 'profile';

              // Detect image URLs
              const isImageUrl = (url: string) => /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(url);
              if (msg.message_type === 'image' || msg.file_url || (msg.content && isImageUrl(String(msg.content).split('?')[0]))) return 'file';

              return 'text';
            })(),
            fileUrl: (() => {
              const url = msg.image || msg.file_url;
              if (url) return url;
              // If content is an image URL, use it
              const isImageUrl = (u: string) => /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(u);
              if (msg.content && isImageUrl(String(msg.content).split('?')[0])) return String(msg.content);
              return undefined;
            })(),
            fileType: (msg.message_type === 'image' || msg.file_type === 'image' || (msg.content && /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(String(msg.content).split('?')[0]))) ? 'image' : 'file',
            is_pinned: msg.is_pinned || false,
            isRead: msg.is_read || false,
            is_edited: msg.is_edited || false,
            is_shared_pull: !!msg.is_shared_pull,
            createdAt: msg.created_at,
            pollData: (msg.poll_data || msg.poll) ? {
              id: (msg.poll_data || msg.poll).id || msg.id,
              question: (msg.poll_data || msg.poll).question || msg.content?.replace(/^Poll: /i, ''),
              options: ((msg.poll_data || msg.poll).choices || (msg.poll_data || msg.poll).options || msg.choices || [])?.map((c: any, index: number) => ({
                id: c.id || index,
                text: typeof c === 'string' ? c : (c.text || c.choice_text || c.label || ''),
                percentage: c.percentage || 0,
                voteCount: c.votes_count || c.vote_count || 0,
                isVoted: c.is_voted || false
              })) || [],
              has_voted: (msg.poll_data || msg.poll).has_voted || (msg.poll_data || msg.poll).is_voted || ((msg.poll_data || msg.poll).choices || (msg.poll_data || msg.poll).options || []).some((c: any) => c.is_voted),
              selected_option_id: (msg.poll_data || msg.poll).selected_option_id || (msg.poll_data || msg.poll).voted_choice_id || ((msg.poll_data || msg.poll).choices || (msg.poll_data || msg.poll).options || []).find((c: any) => c.is_voted)?.id,
              totalVotes: (msg.poll_data || msg.poll).total_votes || ((msg.poll_data || msg.poll).choices || (msg.poll_data || msg.poll).options || []).reduce((acc: number, c: any) => acc + (c.votes_count || c.vote_count || 0), 0),
              category: (msg.poll_data || msg.poll).category?.name || (msg.poll_data || msg.poll).category_name || '',
              commentsCount: (msg.poll_data || msg.poll).total_comments || (msg.poll_data || msg.poll).comments_count || 0,
              sharesCount: (msg.poll_data || msg.poll).total_shares || (msg.poll_data || msg.poll).shares_count || 0,
              isFavorite: (msg.poll_data || msg.poll).is_liked || (msg.poll_data || msg.poll).is_favorite || false,
              isAnonymous: (msg.poll_data || msg.poll).is_anonymous || (msg.poll_data || msg.poll).created_by?.is_anonymous_poll || false,
              creatorId: String((msg.poll_data || msg.poll).created_by?.id || (msg.poll_data || msg.poll).user?.id || ''),
              isShared: !!msg.is_shared_pull,
              allow_change_vote: (msg.poll_data || msg.poll).allow_change_vote,
              allow_multiple_votes: (msg.poll_data || msg.poll).allow_multiple_votes,
              votes_remaining: (msg.poll_data || msg.poll).votes_remaining ?? msg.votes_remaining,
              max_votes_per_user: (msg.poll_data || msg.poll).max_votes_per_user,
              voted_choice_ids: (msg.poll_data || msg.poll).voted_choice_ids || [],
            } : null,
            profileData: (() => {
              const profile = msg.profile_data || msg.profile || msg.shared_user;
              if (profile) {
                return {
                  id: profile.id || msg.id,
                  username: profile.username,
                  fullName: profile.display_name || profile.full_name || (profile.first_name ? `${profile.first_name} ${profile.last_name || ''}`.trim() : ''),
                  avatar: profile.profile_pic ? (profile.profile_pic.startsWith('http') ? profile.profile_pic : `https://api.pullapp.net${profile.profile_pic}`) : profile.avatar,
                  stats: {
                    pullsCreated: profile.total_polls_created || profile.stats?.pulls_count || profile.stats?.pulls_created || 0,
                    followers: profile.connections_count || profile.followers_count || profile.stats?.connections_count || profile.stats?.followers_count || 0,
                    votesReceived: profile.total_votes_received || profile.stats?.votes_received_count || profile.stats?.votes_received || 0,
                  }
                };
              }

              // Fallback for text-based profile shares
              if (msg.content && (String(msg.content).toLowerCase().startsWith('profile:') || String(msg.content).toLowerCase().startsWith('shared a profile:'))) {
                const namePart = String(msg.content).split(': ')[1] || 'User';
                return {
                  id: msg.shared_user_id || msg.id,
                  username: namePart.toLowerCase().replace(/\s+/g, ''),
                  fullName: namePart,
                  stats: { pullsCreated: 0, followers: 0, votesReceived: 0 }
                };
              }
              return undefined;
            })(),
          };
        }).reverse();

        if (pageNum === 1) {
          setMessages(mappedMessages);

          // Identify unread messages from others and mark them as read
          const unreadIds = mappedMessages
            .filter(m => m.sender === 'other' && !m.isRead)
            .map(m => Number(m.id));

          if (unreadIds.length > 0) {
            handleMarkAsRead(unreadIds);
          }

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
    } catch (error: any) {
      console.error('Fetch message history error:', error);
      if (error?.status === 403) {
        showCustomAlertMessage('Access Denied', error.message || 'This chat is no longer accessible.', 'danger');
        navigation.goBack();
      }
      setIsInitialLoading(false);
    } finally {
      setIsLoading(false);
    }
  }, [roomId, roomType, handleMarkAsRead]);

  const loadMore = useCallback(() => {
    if (!isLoading && hasMore) {
      fetchMessageHistory(page + 1);
    }
  }, [isLoading, hasMore, page, fetchMessageHistory]);

  useFocusEffect(
    useCallback(() => {
      fetchMessageHistory();
      fetchOnlineUsers();
      fetchRoomDetails();
    }, [fetchMessageHistory, fetchOnlineUsers, fetchRoomDetails])
  );

  const handleBack = useCallback(() => {
    if (routeParams.fromCreation) {
      // @ts-ignore
      navigation.navigate('MainTabs', {
        screen: 'Feed',
        params: { initialTab: 'Message' }
      });
    } else {
      navigation.goBack();
    }
  }, [navigation, routeParams.fromCreation]);

  const handleMenuPress = useCallback(() => {
    setMenuModalVisible(true);
  }, []);

  const handleCloseMenuModal = useCallback(() => {
    setMenuModalVisible(false);
  }, []);

  // Menu action handlers for Group Chat
  const handleGroupInfo = useCallback(() => {
    // @ts-ignore
    navigation.navigate('GroupInfo', {
      groupId: groupId,
      groupName: contactName,
      groupStatus: contactStatus,
      groupAvatar: contactAvatar,
      type: roomType,
    });
  }, [navigation, groupId, contactName, contactStatus, contactAvatar]);

  const handleSearch = useCallback(() => {
    showCustomAlertMessage('Info', 'Search in chat feature coming soon', 'info');
  }, []);

  const handleAddMembers = useCallback(() => {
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
                ? apiEndPoints.GROUP_CHAT_CLEAR(roomId)
                : apiEndPoints.DIRECT_CHAT_CLEAR(roomId);

              const response = await apiCall('POST', endpoint, null, headers);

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

  const handleLeaveGroup = useCallback(async () => {
    if (!roomId) return;

    Alert.alert(
      'Leave Group',
      'Are you sure you want to leave this group?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Leave',
          style: 'destructive',
          onPress: async () => {
            try {
              const token = userDataRef.current?.data?.tokens?.access;
              if (!token) return;

              const headers = { Authorization: `Bearer ${token}` };
              const response = await apiCall('DELETE', apiEndPoints.GROUP_LEAVE(roomId), null, headers);

              if (response?.status === 200 || response?.status === 201) {
                showCustomAlertMessage('Success', 'You have left the group', 'success');
                // @ts-ignore
                navigation.navigate('MainTabs', {
                  screen: 'Feed',
                  params: { initialTab: 'Message' }
                });
              } else {
                showCustomAlertMessage('Error', 'Failed to leave group', 'danger');
              }
            } catch (error) {
              console.error('Leave group error:', error);
              showCustomAlertMessage('Error', 'An error occurred while leaving group', 'danger');
            }
          },
        },
      ]
    );
  }, [roomId, navigation]);

  // Menu action handlers for 1-1 Chat
  const handleViewProfile = useCallback((userId?: string | number, userName?: string) => {
    const targetUserId = userId || contactId;
    const currentUserId = userDataRef.current?.data?.user?.id;

    if (String(targetUserId) === String(currentUserId)) {
      // @ts-ignore
      navigation.navigate('MainTabs', { screen: 'Profile' });
    } else {
      // @ts-ignore
      navigation.navigate('OtherUserProfile', {
        userId: targetUserId,
        userName: userName || (userId ? 'User' : contactName),
      });
    }
  }, [navigation, contactId, contactName]);

  const handleBlockUser = useCallback(() => {
    showCustomAlertMessage('Info', 'Block user feature coming soon', 'info');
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
        isRead: true,
      };

      setMessages((prev: ChatMessage[]) => [...prev, newMessage]);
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
      setIsLoading(true);
      const formData = new FormData();
      const fileName = file.filename || file.path.split('/').pop() || `image_${Date.now()}.jpg`;
      const fileType = file.mime || 'image/jpeg';
      const photo = {
        uri: Platform.OS === 'ios' ? file.path.replace('file://', '') : file.path,
        type: fileType,
        name: fileName,
      };
      // @ts-ignore
      formData.append('image', photo);
      formData.append('message_type', 'image');
      formData.append('content', 'Uploaded via app');

      const headers = {
        Authorization: `Bearer ${userDataRef.current.data.tokens.access}`,
        // 'Content-Type': 'multipart/form-data', // Usually omitted for fetch/FormData compatibility
      };

      const response = await apiCall('POST', apiEndPoints.CHAT_MEDIA_UPLOAD(roomType, roomId), formData, headers);

      if (response?.status === 200 || response?.status === 201) {
        const fileUrl = response.data?.image || response.data?.url || response.data?.file_url;
        if (fileUrl) {
          const fullUrl = fileUrl.startsWith('http') ? fileUrl : `https://api.pullapp.net${fileUrl}`;
          // Some backends create/store the chat message during media upload itself.
          // In that case, sending an extra socket file_message creates duplicate images.
          const uploadCreatedMessage =
            !!response.data?.id ||
            !!response.data?.message_id ||
            !!response.data?.message?.id ||
            !!response.data?.created_at;

          if (uploadCreatedMessage) {
            fetchMessageHistory(1);
            setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 120);
          } else {
            handleSendMessage(undefined, { url: fullUrl, type: 'image' });
          }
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
      const image = await ImagePicker.openCamera({ width: 800, height: 800, cropping: true, mediaType: 'photo' });
      handleFileUpload(image);
    } catch (error: any) {
      if (error.code !== 'E_PICKER_CANCELLED') console.log('Camera error:', error);
    }
  };

  const openGallery = async () => {
    try {
      const image = await ImagePicker.openPicker({ width: 800, height: 800, cropping: true, mediaType: 'photo' });
      handleFileUpload(image);
    } catch (error: any) {
      if (error.code !== 'E_PICKER_CANCELLED') console.log('Gallery error:', error);
    }
  };

  const handlePlusPress = useCallback(() => {
    setPlusModalVisible(true);
  }, []);

  const handlePlusModalClose = useCallback(() => {
    setPlusModalVisible(false);
  }, []);

  const handleAttachPhoto = useCallback(() => {
    openGallery();
  }, [openGallery]);

  const handleSendPull = useCallback(() => {
    // @ts-ignore
    navigation.navigate('CreatePull', {
      fromChat: true,
      roomId: roomId,
      roomType: roomType,
      contactName: currentContactName,
    });
  }, [roomId, roomType, currentContactName, navigation]);

  const handleMessageLongPress = useCallback((message: ChatMessage) => { console.log('Long press:', message.id); }, []);
  const handleCopyMessage = useCallback((message: ChatMessage) => {
    if (message.message) {
      Clipboard.setString(message.message);
      showCustomAlertMessage('Success', 'Message copied to clipboard', 'success');
    }
  }, []);
  const handleForwardMessage = useCallback((message: ChatMessage) => { showCustomAlertMessage('Info', 'Coming soon', 'info'); }, []);
  const handleDeleteMessage = useCallback(async (message: ChatMessage) => {
    const token = userDataRef.current?.data?.tokens?.access;
    if (!token) return;
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const body = { message_ids: [parseInt(message.id)] };
      const response = await apiCall('POST', apiEndPoints.CHAT_MESSAGES_DELETE, body, headers);
      if (response?.status === 200 || response?.status === 204) {
        setMessages((prev: ChatMessage[]) => prev.filter((msg: ChatMessage) => msg.id !== message.id));
        showCustomAlertMessage('Success', 'Message deleted', 'success');
      }
    } catch (error) { console.error('Delete error:', error); }
  }, []);
  const handleReplyMessage = useCallback((message: ChatMessage) => { showCustomAlertMessage('Info', 'Coming soon', 'info'); }, []);
  const handleStarMessage = useCallback((message: ChatMessage) => { showCustomAlertMessage('Info', 'Coming soon', 'info'); }, []);
  const handlePinMessage = useCallback(async (message: ChatMessage) => {
    const token = userDataRef.current?.data?.tokens?.access;
    if (!token) return;
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const method = message.is_pinned ? 'DELETE' : 'POST';
      const response = await apiCall(method, apiEndPoints.MESSAGE_PIN(message.id), null, headers);
      if (response?.status === 200 || response?.status === 204 || response?.status === 201) {
        setMessages((prev: ChatMessage[]) => prev.map((m: ChatMessage) => m.id === message.id ? { ...m, is_pinned: !m.is_pinned } : m));
        // showCustomAlertMessage('Success', message.is_pinned ? 'Unpinned' : 'Pinned', 'success');
      }
    } catch (error) { console.error('Pin error:', error); }
  }, []);

  const handleReaction = useCallback((message: ChatMessage, emoji: string) => {
    if (!isConnected) return;
    sendMessage({ type: 'reaction', message_id: message.id, emoji: emoji });
  }, [isConnected, sendMessage]);

  const handleEditMessage = useCallback((messageId: string, newContent: string) => {
    if (!isConnected) return;
    sendMessage({ type: 'edit_message', message_id: messageId, content: newContent });
    setMessages((prev: ChatMessage[]) => prev.map((m: ChatMessage) => m.id === messageId ? { ...m, message: newContent } : m));
  }, [isConnected, sendMessage]);

  const handleInfoMessage = useCallback((message: ChatMessage) => {
    const fullTime = message.createdAt ? new Date(message.createdAt).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }) : message.timestamp;

    const info = `Status: ${message.isRead ? 'Read' : 'Sent'}\nSent at: ${fullTime}${message.is_edited ? '\nEdited: Yes' : ''}`;
    showCustomAlertMessage('Message Info', info, 'info');
  }, []);



  const handleVote = useCallback((pollId: string | number, choiceId: string | number, isChangeVote?: boolean) => {
    if (!isConnected) return;

    // Optimistically update the UI
    setMessages((prev: ChatMessage[]) => prev.map((m: ChatMessage) => {
      if (m.type === 'poll' && m.pollData?.id === pollId) {
        const poll = m.pollData;
        const votedChoiceIds = poll.voted_choice_ids ? [...poll.voted_choice_ids] : (poll.selected_option_id ? [poll.selected_option_id] : []);
        const numericChoiceId = Number(choiceId);
        const isSelected = votedChoiceIds.includes(numericChoiceId);

        let newVotedChoiceIds = [...votedChoiceIds];
        let votesRemaining = poll.votes_remaining ?? poll.max_votes_per_user ?? 1;

        if (isSelected) {
          if (isChangeVote) {
            // Unvote logic
            newVotedChoiceIds = newVotedChoiceIds.filter(id => id !== numericChoiceId);
            votesRemaining += 1;
          } else {
            // Unvoting by tapping the option is disabled. Unvoting happens via "Change Vote".
            return m;
          }
        } else {
          // Vote logic
          if (poll.allow_multiple_votes) {
            if (votesRemaining > 0) {
              newVotedChoiceIds.push(numericChoiceId);
              votesRemaining -= 1;
            } else {
              // No votes left, cannot select more
              return m;
            }
          } else {
            // Single vote logic (toggles or replaces)
            if (newVotedChoiceIds.length > 0) {
              if (poll.allow_change_vote || !poll.has_voted) {
                newVotedChoiceIds = [numericChoiceId];
                votesRemaining = 0;
              } else {
                return m;
              }
            } else {
              newVotedChoiceIds = [numericChoiceId];
              votesRemaining = 0;
            }
          }
        }

        // Update option counts and percentages
        const updatedOptions = poll.options.map((opt: any) => {
          const wasSelectedBefore = votedChoiceIds.includes(Number(opt.id));
          const isSelectedNow = newVotedChoiceIds.includes(Number(opt.id));
          let newVoteCount = opt.voteCount || 0;
          if (!wasSelectedBefore && isSelectedNow) newVoteCount += 1;
          if (wasSelectedBefore && !isSelectedNow) newVoteCount -= 1;

          return { ...opt, voteCount: Math.max(0, newVoteCount) };
        });

        const totalVotes = updatedOptions.reduce((acc: number, opt: any) => acc + (opt.voteCount || 0), 0);

        const finalOptions = updatedOptions.map((opt: any) => ({
          ...opt,
          percentage: totalVotes > 0 ? Math.round((opt.voteCount / totalVotes) * 100) : 0
        }));

        return {
          ...m,
          pollData: {
            ...poll,
            has_voted: newVotedChoiceIds.length > 0,
            voted_choice_ids: newVotedChoiceIds,
            selected_option_id: newVotedChoiceIds[0],
            totalVotes: totalVotes,
            votes_remaining: Math.max(0, votesRemaining),
            options: finalOptions
          }
        };
      }
      return m;
    }));

    sendMessage({
      type: 'vote_poll',
      poll_id: pollId,
      choice_id: choiceId
    });
  }, [isConnected, sendMessage]);

  const handleShowResults = useCallback((message: ChatMessage) => {
    if (!message.pollData) return;

    if (message.pollData.isShared) {
      const pollId = message.pollData.id;
      const creatorId = message.pollData.creatorId;

      if (pollId && creatorId) {
        if (message.pollData.isAnonymous) {
          // For anonymous polls, bypass profile and go straight to feed
          // @ts-ignore
          navigation.navigate('MainTabs', {
            screen: 'Feed',
            params: { pollId: String(pollId) }
          });
        } else if (String(creatorId) === String(userData?.data?.user?.id)) {
          // @ts-ignore
          navigation.navigate('MainTabs', {
            screen: 'Profile',
            params: { pollId: String(pollId) }
          });
        } else {
          // @ts-ignore
          navigation.navigate('OtherUserProfile', {
            userId: creatorId,
            pollId: String(pollId)
          });
        }
        return;
      }
    }

    const modalPollData: PollCardItem = {
      id: String(message.pollData.id),
      friendName: message.senderName,
      question: message.pollData.question,
      options: message.pollData.options.map((opt: any) => ({
        id: String(opt.id),
        text: opt.text,
        percentage: opt.percentage,
        voteCount: opt.voteCount
      })),
      views: 0,
      comments: 0,
      likes: 0,
      hasVoted: message.pollData.has_voted,
      selectedOptionId: String(message.pollData.selected_option_id),
      creatorId: String(message.pollData.creatorId || '')
    };

    setSelectedPollForResults(modalPollData);
    setIsPullResultModalVisible(true);
  }, [navigation, userData]);

  const handleToggleFavorite = useCallback(async (pollId: string | number) => {
    // Optimistically update UI
    setMessages((prev: ChatMessage[]) => prev.map((m: ChatMessage) => {
      if (m.type === 'poll' && m.pollData?.id === pollId) {
        return {
          ...m,
          pollData: {
            ...m.pollData,
            isFavorite: !m.pollData.isFavorite
          }
        };
      }
      return m;
    }));

    // Make API call
    const token = userDataRef.current?.data?.tokens?.access;
    if (!token) return;
    try {
      const headers = { Authorization: `Bearer ${token}` };
      // Using POLL_LIKE which acts as the favorite toggle for polls
      // @ts-ignore
      await apiCall('POST', apiEndPoints.POLL_LIKE(pollId), null, headers);
    } catch (error) {
      console.error('Toggle favorite error:', error);
      // Revert optimistic update on failure
      setMessages((prev: ChatMessage[]) => prev.map((m: ChatMessage) => {
        if (m.type === 'poll' && m.pollData?.id === pollId) {
          return {
            ...m,
            pollData: {
              ...m.pollData,
              isFavorite: !m.pollData.isFavorite // revert back
            }
          };
        }
        return m;
      }));
    }
  }, []);

  const getDisplayStatus = () => {
    if (isGroupChat) return onlineUsers.length > 0 ? `${onlineUsers.length} online` : (currentContactBio || 'No bio available');
    const isOnline = onlineUsers.some(u => String(u.id) === String(contactId));
    return isOnline ? 'Online' : (currentContactBio || 'No bio available');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <LinearGradient colors={['#022D5B', '#01050E', '#0A1A09']} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={styles.gradient}>
        <View style={styles.safeArea}>
          <ChatView
            contactName={currentContactName}
            contactStatus={getDisplayStatus()}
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
            onVote={handleVote}
            onShowResults={handleShowResults}
            onUnpinMessage={handlePinMessage}
            onToggleFavorite={handleToggleFavorite}
            plusModalVisible={plusModalVisible}
            onPlusModalClose={handlePlusModalClose}
            onAttachPhoto={handleAttachPhoto}
            onSendPull={handleSendPull}
            isCommunity={roomType === 'community'}
            isDisabledPosting={isDisabledPosting}
            roomType={roomType === 'direct' ? 'user' : roomType}
            onViewProfile={handleViewProfile}
          />
          <PullResultModal
            visible={isPullResultModalVisible}
            onClose={() => setIsPullResultModalVisible(false)}
            pollData={selectedPollForResults}
          />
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
            isAdmin={isGroupChat ? isAdmin : false}
            isCommunity={roomType === 'community'}
          />
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#022D5B' },
  gradient: { flex: 1 },
  safeArea: { flex: 1 },
});

export default ChatScreen;

