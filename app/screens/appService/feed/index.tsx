import React, { useState, useCallback, useContext, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useFocusEffect, useRoute } from '@react-navigation/native';
import FeedView, { FriendPullItem } from './components/FeedView';
import Sidebar from '../../../components/Sidebar';
import { useAuth } from '../../../contexts/Auth';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { Comment } from './components/CommentsModal';
import { Message } from './components/MessageSection';
import NewMessageModal from './components/NewMessageModal';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { UserContext } from '../../../utils/UserContext';
import { PollCardItem } from './components/PollCard';
import { trackVotedPoll, getVotedPollsData, clearVotedPollsData } from '../../../utils/voteTracker';
import { formatChatTimestamp } from '../../../utils/dateHelpers';

const FeedScreenInner = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { signOut } = useAuth();
  const { userData, setUserData, fetchUnreadCount, unreadMessagesCount }: any = useContext(UserContext);

  // @ts-ignore
  const { initialTab = 'ForYou', refresh, pollId, openComments } = route.params || {};
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    if (initialTab) {
      console.log('DEBUG: Setting activeTab via useEffect to:', initialTab);
      setActiveTab(initialTab);
    }
  }, [initialTab]);
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [messageSearchQuery, setMessageSearchQuery] = useState('');
  const [newMessageModalVisible, setNewMessageModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isConversationsLoading, setIsConversationsLoading] = useState(false);
  const [isFeedLoading, setIsFeedLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [votedPollIds, setVotedPollIds] = useState<Set<string>>(new Set());
  const [votedChoices, setVotedChoices] = useState<Record<string, string>>({});
  const votedPollIdsRef = React.useRef<Set<string>>(new Set());
  const votedChoicesRef = React.useRef<Record<string, string>>({});
  const userDataRef = React.useRef(userData);
  const shouldResetIndex = React.useRef(false);
  const forYouPullsLenRef = React.useRef(0);
  const friendPullsLenRef = React.useRef(0);
  const isForYouLoadingMoreRef = React.useRef(false);
  const isFriendsLoadingMoreRef = React.useRef(false);
  const lastForYouRequestedPageRef = React.useRef<string | null>(null);
  const lastFriendsRequestedPageRef = React.useRef<string | null>(null);

  useEffect(() => {
    votedPollIdsRef.current = votedPollIds;
  }, [votedPollIds]);

  useEffect(() => {
    votedChoicesRef.current = votedChoices;
  }, [votedChoices]);

  useEffect(() => {
    userDataRef.current = userData;
  }, [userData]);

  // Track scroll position for each tab
  const [forYouIndex, setForYouIndex] = useState(0);
  const [friendsIndex, setFriendsIndex] = useState(0);

  // Message data - in real app, this would come from API
  const [pinnedMessages, setPinnedMessages] = useState<Message[]>([]);
  const [conversations, setConversations] = useState<Message[]>([]);

  const [friendPulls, setFriendPulls] = useState<FriendPullItem[]>([]);
  const [forYouPulls, setForYouPulls] = useState<FriendPullItem[]>([]);
  const [forYouNextPage, setForYouNextPage] = useState<string | null>(null);
  const [friendsNextPage, setFriendsNextPage] = useState<string | null>(null);
  const [isForYouLoadingMore, setIsForYouLoadingMore] = useState(false);
  const [isFriendsLoadingMore, setIsFriendsLoadingMore] = useState(false);
  const [potd, setPotd] = useState<FriendPullItem | null>(null);
  const [potdExpiresAt, setPotdExpiresAt] = useState<string | null>(null);
  const [potdIsExpired, setPotdIsExpired] = useState<boolean>(false);

  useEffect(() => {
    forYouPullsLenRef.current = forYouPulls.length;
  }, [forYouPulls.length]);

  useEffect(() => {
    friendPullsLenRef.current = friendPulls.length;
  }, [friendPulls.length]);

  useEffect(() => {
    isForYouLoadingMoreRef.current = isForYouLoadingMore;
  }, [isForYouLoadingMore]);

  useEffect(() => {
    isFriendsLoadingMoreRef.current = isFriendsLoadingMore;
  }, [isFriendsLoadingMore]);

  const mapApiToPollItem = useCallback((apiPoll: any): FriendPullItem => {
    // Check multiple possible fields for user participation at poll level
    // Some endpoints return user_vote as an ID, some as an object with ID
    let selectedOptionId =
      (apiPoll.user_vote && typeof apiPoll.user_vote === 'object' ? apiPoll.user_vote.id : apiPoll.user_vote) ||
      apiPoll.user_choice ||
      apiPoll.voted_choice ||
      apiPoll.voted_choice_id ||
      apiPoll.user_selection_id;

    // Safety check: ensure we don't treat "null", "0", or "false" as valid IDs
    const isInvalidId = (val: any) =>
      val === null ||
      val === undefined ||
      val === 'null' ||
      val === 'undefined' ||
      val === 0 ||
      val === '0' ||
      val === '' ||
      val === false ||
      val === 'false';

    if (isInvalidId(selectedOptionId)) {
      selectedOptionId = undefined;
    } else {
      selectedOptionId = String(selectedOptionId);
    }

    // Check if we have a persistent choice for this poll
    const storedChoice = votedChoicesRef.current[String(apiPoll.id)];
    if (!selectedOptionId && storedChoice && storedChoice !== 'true') {
      selectedOptionId = storedChoice;
    }

    // Check if the poll is in our local persistent voted cache
    const hasVotedLocally = votedPollIdsRef.current.has(String(apiPoll.id)) || !!storedChoice;

    const totalVotes = apiPoll.total_votes || (apiPoll.choices || []).reduce((sum: number, c: any) => sum + (c.votes_count || 0), 0);

    const options = (apiPoll.choices || []).map((choice: any) => {
      // Check choice-level flags for participation (common in some endpoints)
      if (choice.user_voted || choice.is_voted || choice.voted || choice.is_selected || choice.has_voted) {
        selectedOptionId = String(choice.id);
      }

      const voteCount = choice.votes_count || 0;
      let percentage = choice.percentage;

      // Calculate percentage if missing from API or if incorrectly 0 when votes exist
      if (percentage === undefined || percentage === null || (percentage === 0 && voteCount > 0 && totalVotes > 0)) {
        percentage = totalVotes > 0 ? Math.round((voteCount / totalVotes) * 100) : 0;
      }

      return {
        id: String(choice.id),
        text: choice.text,
        percentage: percentage || 0,
        voteCount: voteCount,
      };
    });

    // CRITICAL FIX: If API explicitly says user hasn't voted, clear any derived selection
    // unless we have a local optimistic vote pending
    if (apiPoll.is_voted === false && !hasVotedLocally) {
      selectedOptionId = undefined;
    }
    // Ghost mode only applies to comments, not posts — so skip "Ghost User" display name
    const rawDisplayName = apiPoll.created_by?.display_name || '';
    const isGhostDisplayName = rawDisplayName.toLowerCase().includes('ghost');
    const realName = (!isGhostDisplayName && rawDisplayName) ||
      (apiPoll.created_by?.first_name ? `${apiPoll.created_by.first_name}${apiPoll.created_by.last_name ? ' ' + apiPoll.created_by.last_name : ''}` : '') ||
      apiPoll.created_by?.username || 'Unknown';

    return {
      id: String(apiPoll.id),
      friendName: realName,
      friendAvatar: apiPoll.created_by?.profile_pic ? `https://api.pullapp.net${apiPoll.created_by.profile_pic}` : undefined,
      question: apiPoll.question,
      options: options,
      views: apiPoll.total_views || 0,
      comments: apiPoll.total_comments || 0,
      shares: apiPoll.total_shares || 0,
      isFavorite: apiPoll.is_favorite || false,
      isLiked: apiPoll.is_liked || false,
      likes: apiPoll.total_likes || 0,
      selectedOptionId: selectedOptionId,
      hasVoted: hasVotedLocally || selectedOptionId !== undefined || apiPoll.is_voted === true,
      totalVotes: apiPoll.total_votes || 0,
      creatorId: apiPoll.created_by?.id ? String(apiPoll.created_by.id) : undefined,
      isGhost: false, // Ghost mode only applies to comments, NOT to posts (per requirement)
      isAnonymous: apiPoll.is_anonymous || apiPoll.created_by?.is_anonymous_poll || false,
      isBlocked: apiPoll.created_by?.is_blocked || apiPoll.created_by?.profile?.is_blocked || false,
      isPotd: apiPoll.poll_of_the_day || false,
    };
  }, []);

  const getPollListAndNext = useCallback((data: any): { polls: any[]; next: string | null } => {
    const nestedPolls = data?.polls;
    const hasNestedPaginationObject = nestedPolls && !Array.isArray(nestedPolls) && typeof nestedPolls === 'object';
    const polls = hasNestedPaginationObject
      ? (nestedPolls.results || [])
      : (data?.results || (Array.isArray(nestedPolls) ? nestedPolls : (Array.isArray(data) ? data : [])));
    const next = hasNestedPaginationObject
      ? (nestedPolls.next || null)
      : (data?.next || null);
    return { polls, next };
  }, []);

  const dedupePollItems = useCallback((items: FriendPullItem[]) => {
    const seen = new Set<string>();
    return items.filter((item) => {
      const id = String(item?.id || '');
      if (!id || seen.has(id)) return false;
      seen.add(id);
      return true;
    });
  }, []);

  const fetchConversations = useCallback(async () => {
    const accessToken = userDataRef.current?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      setIsConversationsLoading(true);
      const headers = { Authorization: `Bearer ${accessToken}` };
      const currentUserId = userDataRef.current?.data?.user?.id;

      const [directRes, groupsRes, pinnedRes, communitiesRes] = await Promise.allSettled([
        apiCall('GET', apiEndPoints.DIRECT_CHATS_LIST, null, headers),
        apiCall('GET', apiEndPoints.GROUPS_LIST, null, headers),
        apiCall('GET', apiEndPoints.PINNED_CHATS_LIST, null, headers),
        apiCall('GET', apiEndPoints.COMMUNITIES_LIST, null, headers)
      ]);

      const allConversations: Message[] = [];
      const pinned: Message[] = [];
      const pinnedIds = new Set<string>();

      // 1. Process Pinned Chats FIRST
      if (pinnedRes.status === 'fulfilled' && pinnedRes.value?.status === 200) {
        const pinnedData = pinnedRes.value.data?.results || (Array.isArray(pinnedRes.value.data) ? pinnedRes.value.data : []);
        pinnedData.forEach((item: any) => {
          const itemId = String(item.id);
          if (pinnedIds.has(itemId)) return;

          let otherUser = item.other_user;
          const isCommunity = item.type === 'community' || item.is_community === true || !!item.community_pic || !!item.image || !!item.icon;
          const isGroup = isCommunity || item.type === 'group' || !!item.group_pic || !item.other_user;

          if (!isGroup) {
            if (!otherUser && item.members && Array.isArray(item.members)) {
              otherUser = item.members.find((m: any) => String(m.id) !== String(currentUserId));
            }
            if (!otherUser && item.members && item.members.length > 0) {
              otherUser = item.members[0];
            }
          }

          let displayName = item.name || otherUser?.display_name ||
            (otherUser?.first_name ? `${otherUser.first_name} ${otherUser.last_name || ''}`.trim() : '') ||
            (isCommunity ? 'Community' : (isGroup ? 'Group' : 'User'));

          if (displayName === 'User' && item.name && item.name.startsWith('Chat: ')) {
            displayName = item.name.replace('Chat: ', '');
          }

          const rawAvatar = item.community_pic || item.image || item.icon || item.group_pic || otherUser?.profile_pic;
          const avatarUrl = rawAvatar
            ? (rawAvatar.startsWith('http') ? rawAvatar : `https://api.pullapp.net${rawAvatar}`)
            : (displayName[0] || 'U').toUpperCase();

          const lastMsg = item.last_message;
          let lastMsgDisplay = lastMsg?.content || 'No messages';
          let messageType: Message['messageType'] = 'text';

          const roomType = isCommunity ? 'community' : (isGroup ? 'group' : 'user');

          if (lastMsg) {
            if (lastMsg.message_type === 'system') {
            } else {
              if (lastMsg.message_type === 'poll' || lastMsg.poll_data || lastMsg.poll) {
                const pollObj = lastMsg.poll_data || lastMsg.poll;
                lastMsgDisplay = pollObj?.question ? `Poll: ${pollObj.question}` : 'Poll';
                messageType = 'poll';
              } else if (lastMsg.message_type === 'image' || String(lastMsg.content || '').trim().toLowerCase() === 'uploaded via app') {
                lastMsgDisplay = 'Photo';
                messageType = 'photo';
              } else if (lastMsg.message_type === 'file_message' || lastMsg.file_url) {
                const isImg = lastMsg.file_type === 'image' || /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(String(lastMsg.file_url || '').split('?')[0]);
                lastMsgDisplay = isImg ? 'Photo' : 'Attachment';
                messageType = isImg ? 'photo' : 'attachment';
              }
              if (isGroup && lastMsg.sender && lastMsg.sender.first_name) {
                lastMsgDisplay = `${lastMsg.sender.first_name}: ${lastMsgDisplay}`;
              }
            }
          }

          const senderId = lastMsg?.sender_id || lastMsg?.sender?.id;
          const isSentByMe = !!currentUserId && !!senderId && String(senderId) === String(currentUserId);
          const isSystem = lastMsg?.message_type === 'system';

          pinned.push({
            id: itemId,
            name: displayName,
            status: otherUser?.bio || '',
            avatar: avatarUrl,
            message: lastMsgDisplay,
            timestamp: formatChatTimestamp(lastMsg?.created_at || item.updated_at || item.created_at),
            rawTimestamp: lastMsg?.created_at || item.updated_at || item.created_at,
            isRead: !lastMsg || isSystem || (item.unread_count || 0) === 0 || isSentByMe,
            unreadCount: item.unread_count,
            type: roomType,
            messageType,
            isPinned: true,
            otherUserId: otherUser?.id ? String(otherUser.id) : undefined,
          });
          pinnedIds.add(itemId);
        });
      }

      // 2. Process Direct Chats
      if (directRes.status === 'fulfilled' && directRes.value?.status === 200) {
        const direct = directRes.value.data?.results || (Array.isArray(directRes.value.data) ? directRes.value.data : []);
        direct.forEach((item: any) => {
          const itemId = String(item.id);
          if (pinnedIds.has(itemId)) return;

          let otherUser = item.other_user;

          // If other_user is not provided, find it in members
          if (!otherUser && item.members && Array.isArray(item.members)) {
            otherUser = item.members.find((m: any) => String(m.id) !== String(currentUserId));
          }

          // Fallback if still not found (e.g. self chat or issue)
          if (!otherUser && item.members && item.members.length > 0) {
            otherUser = item.members[0];
          }

          let displayName = otherUser?.display_name ||
            (otherUser?.first_name ? `${otherUser.first_name} ${otherUser.last_name || ''}`.trim() : '') ||
            otherUser?.username ||
            'User';

          // Special handling for auto-generated group names like "Chat: A & B"
          if (displayName === 'User' && item.name && item.name.startsWith('Chat: ')) {
            const parts = item.name.replace('Chat: ', '').split(' & ');
            // We don't know which one is the other user easily from strings, but usually it's the one that isn't me. 
            // Since we don't have my name here easily accessible besides userdata, we rely on the members filter above.
            // If members filter failed, we might use the raw item name but try to strip "Chat: "
            displayName = item.name.replace('Chat: ', '');
          } else if (displayName === 'User' && item.name) {
            displayName = item.name;
          }

          const avatarUrl = otherUser?.profile_pic
            ? (otherUser.profile_pic.startsWith('http') ? otherUser.profile_pic : `https://api.pullapp.net${otherUser.profile_pic}`)
            : null;

          const lastMsg = item.last_message;
          let displayMsg = lastMsg?.content || 'No messages';
          let messageType: Message['messageType'] = 'text';

          // Special handling for different message types
          if (lastMsg) {
            if (lastMsg.message_type === 'system') {
              // Show system content directly
            } else if (lastMsg.message_type === 'poll' || lastMsg.poll_data || lastMsg.poll) {
              const pollObj = lastMsg.poll_data || lastMsg.poll;
              displayMsg = pollObj?.question ? `Poll: ${pollObj.question}` : 'Poll';
              messageType = 'poll';
            } else if (
              lastMsg.message_type === 'image' ||
              String(lastMsg.content || '').trim().toLowerCase() === 'uploaded via app'
            ) {
              displayMsg = 'Photo';
              messageType = 'photo';
            } else if (lastMsg.message_type === 'file_message' || lastMsg.file_url) {
              const isImage =
                lastMsg.file_type === 'image' ||
                /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(String(lastMsg.file_url || '').split('?')[0]) ||
                /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(String(lastMsg.content || '').split('?')[0]);
              displayMsg = isImage ? 'Photo' : 'Attachment';
              messageType = isImage ? 'photo' : 'attachment';
            } else if (/\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(String(lastMsg.content || '').split('?')[0])) {
              // Sometimes backend sends image URL in content as a normal text message.
              displayMsg = 'Photo';
              messageType = 'photo';
            }
          }

          const senderId = lastMsg?.sender_id || lastMsg?.sender?.id;
          const isSentByMe = !!currentUserId && !!senderId && String(senderId) === String(currentUserId);
          const isSystem = lastMsg?.message_type === 'system';

          const msg: Message = {
            id: String(item.id),
            name: displayName,
            status: otherUser?.bio || '', // Using bio as status
            avatar: avatarUrl || displayName[0]?.toUpperCase() || 'U',
            message: displayMsg,
            timestamp: formatChatTimestamp(item.last_message?.created_at || item.updated_at || item.created_at),
            rawTimestamp: item.last_message?.created_at || item.updated_at || item.created_at,
            isRead: !lastMsg || isSystem || (item.unread_count || 0) === 0 || isSentByMe,
            unreadCount: item.unread_count,
            type: 'user',
            messageType,
            isPinned: !!item.is_pinned,
            otherUserId: otherUser?.id ? String(otherUser.id) : undefined,
          };
          if (item.is_pinned) pinned.push(msg);
          else allConversations.push(msg);
        });
      }

      if (groupsRes.status === 'fulfilled' && groupsRes.value?.status === 200) {
        const groups = groupsRes.value.data?.results || (Array.isArray(groupsRes.value.data) ? groupsRes.value.data : []);
        groups.forEach((item: any) => {
          // Filter out system-generated group names that look like "Chat: A & B"
          // as these are often redundant or confusing to users who only want named groups
          if (item.name && item.name.startsWith('Chat: ')) {
            return;
          }

          const lastMsg = item.last_message;
          let lastMsgDisplay = lastMsg?.content || 'No messages';
          let messageType: Message['messageType'] = 'text';

          // Special handling for different message types
          if (lastMsg) {
            if (lastMsg.message_type === 'system') {
              // No prefix for system messages
            } else {
              // Handle other types
              if (lastMsg.message_type === 'poll' || lastMsg.poll_data || lastMsg.poll) {
                const pollObj = lastMsg.poll_data || lastMsg.poll;
                lastMsgDisplay = pollObj?.question ? `Poll: ${pollObj.question}` : 'Poll';
                messageType = 'poll';
              } else if (
                lastMsg.message_type === 'image' ||
                String(lastMsg.content || '').trim().toLowerCase() === 'uploaded via app'
              ) {
                lastMsgDisplay = 'Photo';
                messageType = 'photo';
              } else if (lastMsg.message_type === 'file_message' || lastMsg.file_url) {
                const isImage =
                  lastMsg.file_type === 'image' ||
                  /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(String(lastMsg.file_url || '').split('?')[0]) ||
                  /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(String(lastMsg.content || '').split('?')[0]);
                lastMsgDisplay = isImage ? 'Photo' : 'Attachment';
                messageType = isImage ? 'photo' : 'attachment';
              } else if (/\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(String(lastMsg.content || '').split('?')[0])) {
                lastMsgDisplay = 'Photo';
                messageType = 'photo';
              }
              // Prepend sender name for non-system messages in groups
              if (lastMsg.sender && lastMsg.sender.first_name) {
                lastMsgDisplay = `${lastMsg.sender.first_name}: ${lastMsgDisplay}`;
              }
            }
          }


          const senderId = lastMsg?.sender_id || lastMsg?.sender?.id;
          const isSentByMe = !!currentUserId && !!senderId && String(senderId) === String(currentUserId);
          const isSystem = lastMsg?.message_type === 'system';

          const rawAvatar = item.group_pic || item.profile_pic;
          const avatarUrl = rawAvatar
            ? (rawAvatar.startsWith('http') ? rawAvatar : `https://api.pullapp.net${rawAvatar}`)
            : (item.name || 'G')[0].toUpperCase();

          const msg: Message = {
            id: String(item.id),
            name: item.name || 'Group',
            status: '',
            avatar: avatarUrl,
            message: lastMsgDisplay,
            timestamp: formatChatTimestamp(lastMsg?.created_at || item.updated_at || item.created_at),
            rawTimestamp: lastMsg?.created_at || item.updated_at || item.created_at,
            isRead: !lastMsg || isSystem || (item.unread_count || 0) === 0 || isSentByMe,
            unreadCount: item.unread_count,
            type: 'group',
            messageType,
            isPinned: !!item.is_pinned,
          };
          if (item.is_pinned) pinned.push(msg);
          else allConversations.push(msg);
        });
      }

      if (communitiesRes.status === 'fulfilled' && communitiesRes.value?.status === 200) {
        const communities = communitiesRes.value.data?.results || (Array.isArray(communitiesRes.value.data) ? communitiesRes.value.data : []);
        communities.forEach((item: any) => {
          const lastMsg = item.last_message;
          let lastMsgDisplay = lastMsg?.content || 'No messages';
          let messageType: Message['messageType'] = 'text';

          if (lastMsg) {
            if (lastMsg.message_type === 'system') {
              // No prefix
            } else {
              if (lastMsg.message_type === 'poll' || lastMsg.poll_data || lastMsg.poll) {
                const pollObj = lastMsg.poll_data || lastMsg.poll;
                lastMsgDisplay = pollObj?.question ? `Poll: ${pollObj.question}` : 'Poll';
                messageType = 'poll';
              } else if (
                lastMsg.message_type === 'image' ||
                String(lastMsg.content || '').trim().toLowerCase() === 'uploaded via app'
              ) {
                lastMsgDisplay = 'Photo';
                messageType = 'photo';
              } else if (lastMsg.message_type === 'file_message' || lastMsg.file_url) {
                const isImage =
                  lastMsg.file_type === 'image' ||
                  /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(String(lastMsg.file_url || '').split('?')[0]) ||
                  /\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(String(lastMsg.content || '').split('?')[0]);
                lastMsgDisplay = isImage ? 'Photo' : 'Attachment';
                messageType = isImage ? 'photo' : 'attachment';
              } else if (/\.(jpg|jpeg|png|gif|webp|heic|bmp)$/i.test(String(lastMsg.content || '').split('?')[0])) {
                lastMsgDisplay = 'Photo';
                messageType = 'photo';
              }
              if (lastMsg.sender && lastMsg.sender.first_name) {
                lastMsgDisplay = `${lastMsg.sender.first_name}: ${lastMsgDisplay}`;
              }
            }
          }


          const senderId = lastMsg?.sender_id || lastMsg?.sender?.id;
          const isSentByMe = !!currentUserId && !!senderId && String(senderId) === String(currentUserId);
          const isSystem = lastMsg?.message_type === 'system';

          const rawAvatar = item.community_pic || item.image || item.icon;
          const avatarUrl = rawAvatar
            ? (rawAvatar.startsWith('http') ? rawAvatar : `https://api.pullapp.net${rawAvatar}`)
            : (item.name || 'C')[0].toUpperCase();

          const msg: Message = {
            id: String(item.id),
            name: item.name || 'Community',
            status: '',
            avatar: avatarUrl,
            message: lastMsgDisplay,
            timestamp: formatChatTimestamp(lastMsg?.created_at || item.updated_at || item.created_at),
            rawTimestamp: lastMsg?.created_at || item.updated_at || item.created_at,
            isRead: !lastMsg || isSystem || (item.unread_count || 0) === 0 || isSentByMe,
            unreadCount: item.unread_count,
            type: 'community',
            messageType,
            isPinned: !!item.is_pinned,
            subGroups: ['General', 'Announcements'] // Mocking sub-groups for now
          };
          if (item.is_pinned || pinnedIds.has(msg.id)) {
            if (!pinnedIds.has(msg.id)) {
              pinned.push(msg);
              pinnedIds.add(msg.id);
            }
          } else {
            allConversations.push(msg);
          }
        });
      }

      // 5. Finalize sorting and state updates
      allConversations.sort((a, b) => {
        const timeA = a.rawTimestamp ? new Date(a.rawTimestamp).getTime() : 0;
        const timeB = b.rawTimestamp ? new Date(b.rawTimestamp).getTime() : 0;
        return timeB - timeA;
      });

      pinned.sort((a, b) => {
        const timeA = a.rawTimestamp ? new Date(a.rawTimestamp).getTime() : 0;
        const timeB = b.rawTimestamp ? new Date(b.rawTimestamp).getTime() : 0;
        return timeB - timeA;
      });

      setPinnedMessages(pinned);
      setConversations(allConversations);
      fetchUnreadCount();
    } catch (error) {
      console.error('Fetch conversations error:', error);
    } finally {
      setIsConversationsLoading(false);
    }
  }, []);

  const fetchFeed = useCallback(async (showLoading = true) => {
    const accessToken = userDataRef.current?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      if (showLoading) setIsLoading(true); // showLoading controls whether we show the full screen/initial loader
      setIsFeedLoading(showLoading);
      const headers = { Authorization: `Bearer ${accessToken}` };

      let forYouUrl = apiEndPoints.POLLS_LIST;
      if (pollId) {
        forYouUrl += `?poll_id=${pollId}`;
        console.log(`DEBUG: Fetching filtered feed for pollId: ${pollId}`);
      }

      // Fetch POTD, Feed and Conversations
      const [potdResponse, forYouResponse, friendsResponse] = await Promise.all([
        apiCall('GET', apiEndPoints.POLL_OF_THE_DAY, null, headers),
        apiCall('GET', forYouUrl, null, headers),
        apiCall('GET', (apiEndPoints as any).FRIEND_POLLS, null, headers)
      ]);

      if (potdResponse?.status === 200 && potdResponse.data) {
        const potdData = potdResponse.data;
        const mappedPotd = mapApiToPollItem(potdData.poll || potdData);
        setPotd(mappedPotd);
        setPotdExpiresAt(potdData.expires_at || null);
        setPotdIsExpired(potdData.is_expired || false);
      } else {
        setPotd(null);
        setPotdExpiresAt(null);
        setPotdIsExpired(false);
      }

      if (forYouResponse?.status === 200) {
        const { polls: extractedForYouPolls, next: extractedForYouNext } = getPollListAndNext(forYouResponse.data);
        let rawPolls = extractedForYouPolls;

        // If we have a pollId from navigation, prioritize it
        if (pollId) {
          const pollIndex = rawPolls.findIndex((p: any) => String(p.id) === String(pollId));
          if (pollIndex !== -1) {
            const targetedPoll = rawPolls.splice(pollIndex, 1)[0];
            rawPolls = [targetedPoll, ...rawPolls];
            // Ensure we are on the correct tab
            setActiveTab('ForYou');
          }
        } else {
          rawPolls.sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        }

        let mappedForYou = rawPolls.map(mapApiToPollItem);

        // POTD Logic:
        // 1. We already have 'potd' from the specific endpoint (lines 619-624)
        // 2. Check the main feed for the same poll or any poll flagged as POTD
        let potdFromList = mappedForYou.find((p: FriendPullItem) => (p as any).isPotd || (potd && p.id === potd.id));

        let finalPotd = potd;

        // Merge logic: If the POTD is in the main list, use the list's version for interaction data
        // but keep the expiry info from the specific endpoint.
        if (potd && potdFromList) {
          finalPotd = {
            ...potd,
            ...potdFromList,
            isPotd: true,
            // Prefer interaction data from the main list as it is typically more up-to-date with user state
            selectedOptionId: potdFromList.selectedOptionId || potd.selectedOptionId,
            hasVoted: potdFromList.hasVoted || potd.hasVoted,
          };
          setPotd(finalPotd);
        } else if (potdFromList && !potd) {
          const rawPotdData = rawPolls.find((p: any) => String(p.id) === potdFromList?.id);
          finalPotd = potdFromList;
          setPotd(potdFromList);
          setPotdExpiresAt(rawPotdData?.potd_expires_at || rawPotdData?.expires_at || null);
          setPotdIsExpired(rawPotdData?.potd_expired || rawPotdData?.is_expired || false);
        }

        // Ensure the POTD is at the top of the list
        if (!pollId && finalPotd) {
          mappedForYou = [finalPotd, ...mappedForYou.filter((p: FriendPullItem) => p.id !== finalPotd!.id)];
        }

        setForYouPulls(dedupePollItems(mappedForYou));
        setForYouNextPage(extractedForYouNext);
      }

      if (friendsResponse?.status === 200) {
        const { polls: extractedFriendPolls, next: extractedFriendsNext } = getPollListAndNext(friendsResponse.data);
        let rawPolls = extractedFriendPolls;

        // If we have a pollId from navigation, prioritize it
        if (pollId) {
          const pollIndex = rawPolls.findIndex((p: any) => String(p.id) === String(pollId));
          if (pollIndex !== -1) {
            const targetedPoll = rawPolls.splice(pollIndex, 1)[0];
            rawPolls = [targetedPoll, ...rawPolls];
            // Ensure we are on the correct tab if it was a friend poll notification
            // (Comment notifications usually come from polls, so ForYou or Friends is fine)
            // But if it's found in friends, maybe switch to Friends.
            // For now, let's keep it simple as ForYou covers most cases.
          }
        } else {
          rawPolls.sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        }

        setFriendPulls(dedupePollItems(rawPolls.map(mapApiToPollItem)));
        setFriendsNextPage(extractedFriendsNext);
      }
    } catch (error) {
      console.error('Fetch feed error:', error);
    } finally {
      setIsFeedLoading(false);
      setIsLoading(false); // Clear both loading states
    }
  }, [pollId, mapApiToPollItem, getPollListAndNext, dedupePollItems]);

  const handleForYouLoadMore = useCallback(async () => {
    const accessToken = userDataRef.current?.data?.tokens?.access;
    if (!accessToken || !forYouNextPage || isForYouLoadingMoreRef.current) return;
    if (lastForYouRequestedPageRef.current === forYouNextPage) return;
    try {
      setIsForYouLoadingMore(true);
      isForYouLoadingMoreRef.current = true;
      lastForYouRequestedPageRef.current = forYouNextPage;
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', forYouNextPage, null, headers);
      if (response?.status === 200) {
        const { polls: nextPollsRaw, next } = getPollListAndNext(response.data);
        const mapped = nextPollsRaw.map(mapApiToPollItem);
        setForYouPulls((prev) => {
          const existingIds = new Set(prev.map((p) => p.id));
          const deduped = mapped.filter((p) => !existingIds.has(p.id));
          return dedupePollItems([...prev, ...deduped]);
        });
        setForYouNextPage(next);
      }
    } catch (error) {
      console.error('For You load more error:', error);
    } finally {
      setIsForYouLoadingMore(false);
      isForYouLoadingMoreRef.current = false;
    }
  }, [forYouNextPage]);

  const handleFriendsLoadMore = useCallback(async () => {
    const accessToken = userDataRef.current?.data?.tokens?.access;
    if (!accessToken || !friendsNextPage || isFriendsLoadingMoreRef.current) return;
    if (lastFriendsRequestedPageRef.current === friendsNextPage) return;
    try {
      setIsFriendsLoadingMore(true);
      isFriendsLoadingMoreRef.current = true;
      lastFriendsRequestedPageRef.current = friendsNextPage;
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', friendsNextPage, null, headers);
      if (response?.status === 200) {
        const { polls: nextPollsRaw, next } = getPollListAndNext(response.data);
        const mapped = nextPollsRaw.map(mapApiToPollItem);
        setFriendPulls((prev) => {
          const existingIds = new Set(prev.map((p) => p.id));
          const deduped = mapped.filter((p) => !existingIds.has(p.id));
          return dedupePollItems([...prev, ...deduped]);
        });
        setFriendsNextPage(next);
      }
    } catch (error) {
      console.error('Friends load more error:', error);
    } finally {
      setIsFriendsLoadingMore(false);
      isFriendsLoadingMoreRef.current = false;
    }
  }, [friendsNextPage]);

  const fetchUserProfile = useCallback(async () => {
    const accessToken = userDataRef.current?.data?.tokens?.access;
    if (!accessToken) return;
    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', apiEndPoints.USER_PROFILE, null, headers);
      if (response?.status === 200) {
        setUserData((prev: any) => {
          if (!prev) return prev;
          return {
            ...prev,
            data: {
              ...prev.data,
              user: {
                ...(prev.data?.user || {}),
                ...response.data
              }
            }
          };
        });
      }
    } catch (error) {
      console.error('Fetch profile error:', error);
    }
  }, [setUserData]); // setUserData is stable from context

  const loadVotedPolls = useCallback(async () => {
    const data = await getVotedPollsData();
    const ids = new Set(Object.keys(data));
    setVotedPollIds(ids);
    setVotedChoices(data);
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (shouldResetIndex.current) {
        setForYouIndex(0);
        setFriendsIndex(0);
        shouldResetIndex.current = false;
      }

      loadVotedPolls();
      // Always fetch silently on focus to keep poll states (favorite/vote) synced
      // across different screens, without triggering the full-screen loading UI
      const shouldShowLoading = forYouPullsLenRef.current === 0 && friendPullsLenRef.current === 0;
      fetchFeed(shouldShowLoading);
      fetchConversations();
      fetchUserProfile();
    }, [loadVotedPolls, fetchFeed, fetchConversations, fetchUserProfile])
  );

  useEffect(() => {
    if (pollId) {
      console.log('DEBUG: pollId changed, fetching feed:', pollId);
      fetchFeed(true);
    }
  }, [pollId, fetchFeed]);

  useEffect(() => {
    if (refresh) {
      console.log('DEBUG: Refreshing feed via tab click');
      setForYouIndex(0);
      setFriendsIndex(0);
      setActiveTab('ForYou');
      handleRefresh();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refresh]);

  const handleRefresh = useCallback(async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    shouldResetIndex.current = true;
    try {
      await Promise.all([
        fetchFeed(),
        fetchConversations(),
        fetchUserProfile()
      ]);
    } finally {
      setIsRefreshing(false);
    }
  }, [fetchFeed, fetchConversations, fetchUserProfile, isRefreshing]);

  const visitMessagesTab = useCallback(async () => {
    const accessToken = userDataRef.current?.data?.tokens?.access;
    if (!accessToken) return;

    const headers = { Authorization: `Bearer ${accessToken}` };
    try {
      // Marks the "Messages" tab as visited/read on the server side.
      await apiCall('POST', apiEndPoints.CHAT_MESSAGES_TAB_VISIT, {}, headers);
    } catch (err) {
      console.log('CHAT_MESSAGES_TAB_VISIT failed:', err);
    } finally {
      // Refresh badge counts from GET /users/me/is
      fetchUnreadCount();
    }
  }, [fetchUnreadCount]);

  const lastActiveTabRef = React.useRef<string | null>(null);
  useEffect(() => {
    const prev = lastActiveTabRef.current;
    lastActiveTabRef.current = activeTab;

    if (activeTab === 'Message' && prev !== 'Message') {
      visitMessagesTab();
    }
  }, [activeTab, visitMessagesTab]);

  // No mock comments needed

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    console.log('Tab changed to:', tab);
  };

  const handleMenuPress = () => {
    setSidebarVisible(true);
  };

  const handleCloseSidebar = () => {
    setSidebarVisible(false);
  };

  const handleLogout = async () => {
    try {
      setSidebarVisible(false);
      await clearVotedPollsData();
      await signOut();
      // showCustomAlertMessage('Success', 'Logged out successfully', 'success');
    } catch (error: any) {
      showCustomAlertMessage('Error', error.message || 'Failed to logout', 'danger');
    }
  };

  const handleSearchPress = () => {
    console.log('Search pressed');
    shouldResetIndex.current = false;
    // @ts-ignore
    navigation.navigate('FindFriends');
    // Add navigation to search screen here
  };

  const handleFindFriendsPress = () => {
    shouldResetIndex.current = false;
    // @ts-ignore
    navigation.navigate('FindFriends', { initialTab: 'User' });
  };

  const handleMessageSearchChange = (query: string) => {
    setMessageSearchQuery(query);
  };

  const handleMessagePlusPress = () => {
    shouldResetIndex.current = false;
    setNewMessageModalVisible(true);
  };

  const handleNewChat = () => {
    // @ts-ignore
    navigation.navigate('NewGroup', { isNewChat: true });
  };

  const handleNewGroup = () => {
    // @ts-ignore
    navigation.navigate('NewGroup', { isNewChat: false });
  };

  const handleNewCommunity = () => {
    // @ts-ignore
    navigation.navigate('NewGroup', { isCommunity: true });
  };

  const handleConversationPress = useCallback((item: Message) => {
    shouldResetIndex.current = false;
    console.log('Conversation pressed:', item.id);
    // Navigate to chat screen
    const isGroupChat = item.type === 'group' || item.type === 'community';
    // For direct chats: roomId is the chat room ID, contactId is the other user's ID
    // For groups/communities: both IDs are the same (group/community ID)
    const roomId = item.id; // Always the room ID
    const contactId = item.type === 'user' && item.otherUserId ? item.otherUserId : item.id;
    // @ts-ignore
    navigation.navigate('Chat', {
      contactName: item.name,
      contactStatus: item.status || '',
      contactAvatar: item.avatar || null,
      roomId: roomId, // Add room ID for WebSocket
      contactId: contactId, // User ID for profile fetching
      isGroupChat: isGroupChat,
      groupId: isGroupChat ? item.id : null,
      type: item.type,
    });
  }, [navigation]);

  const handlePinnedPress = useCallback((item: Message) => {
    shouldResetIndex.current = false;
    handleConversationPress(item);
  }, [handleConversationPress]);

  const handleConversationLongPress = useCallback((item: Message) => {
    const isPinned = !!item.isPinned;
    Alert.alert(
      isPinned ? 'Unpin Chat' : 'Pin Chat',
      `Are you sure you want to ${isPinned ? 'unpin' : 'pin'} "${item.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: isPinned ? 'Unpin' : 'Pin',
          onPress: () => togglePin(item)
        }
      ]
    );
  }, []);

  const togglePin = async (item: Message) => {
    const accessToken = userDataRef.current?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const isCurrentlyPinned = !!item.isPinned;
      const isGroup = item.type === 'group';
      const isCommunity = item.type === 'community';
      let url = apiEndPoints.CHAT_PIN_TOGGLE(item.id); // Default to direct chat
      
      if (isGroup) {
        url = (apiEndPoints as any).GROUP_PIN_TOGGLE(item.id);
      } else if (isCommunity) {
        url = (apiEndPoints as any).COMMUNITY_PIN_TOGGLE(item.id);
      }

      // Method post for pin, delete for unpin
      const method = isCurrentlyPinned ? 'DELETE' : 'POST';
      const response = await apiCall(method, url, null, headers);

      if (response?.status === 200 || response?.status === 201 || response?.status === 204) {
        showCustomAlertMessage('Success', `Chat ${isCurrentlyPinned ? 'unpinned' : 'pinned'} successfully`, 'success');
        fetchConversations(); // Refresh list to reflect changes
      } else {
        showCustomAlertMessage('Error', 'Failed to update pin status', 'danger');
      }
    } catch (error: any) {
      console.error('Toggle pin error:', error);
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };


  const handleFriendPullPress = useCallback((item: FriendPullItem) => {
    console.log('Friend pull pressed:', item.id);
    if (item.creatorId) {
      shouldResetIndex.current = false;
      if (item.creatorId === String(userDataRef.current?.data?.user?.id)) {
        // @ts-ignore
        navigation.navigate('MainTabs', {
          screen: 'Profile',
          params: { pollId: item.id }
        });
      } else {
        // @ts-ignore
        navigation.navigate('OtherUserProfile', {
          userId: item.creatorId,
          userName: item.friendName,
          pollId: item.id
        });
      }
    }
  }, [navigation]);

  const handleDeletePull = useCallback(async (pullId: string) => {
    if (!userDataRef.current?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userDataRef.current.data.tokens.access}` };
      const response = await apiCall('DELETE', (apiEndPoints as any).POLL_DELETE(pullId), null, headers);

      if (response?.status === 200 || response?.status === 204) {
        showCustomAlertMessage('Success', 'Pull deleted successfully', 'success');
        setForYouPulls((prev) => prev.filter((item) => item.id !== pullId));
        setFriendPulls((prev) => prev.filter((item) => item.id !== pullId));
      } else {
        showCustomAlertMessage('Error', 'Failed to delete pull', 'danger');
      }
    } catch (error) {
      console.error('Delete pull error:', error);
      showCustomAlertMessage('Error', 'An error occurred during deletion', 'danger');
    }
  }, []);

  const handleFriendPullShare = useCallback((item: FriendPullItem) => {
    console.log('Share friend pull:', item.id);
    // Handle share action
  }, []);

  const handleFriendPullMenu = useCallback((item: FriendPullItem) => {
    console.log('Friend pull menu:', item.id);
    // Modal is now handled by PollCard component
  }, []);

  const handleFriendPullForwardToGroup = useCallback((item: FriendPullItem) => {
    console.log('Forward to group:', item.id);
    // Handle forward to group action
    showCustomAlertMessage('Info', 'Forward to group feature coming soon', 'info');
  }, []);

  const handleFriendPullNotInterested = useCallback(async (item: FriendPullItem) => {
    if (!userData?.data?.tokens?.access || !item.id) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('POST', (apiEndPoints as any).POLL_NOT_INTERESTED(item.id), {}, headers);

      if (response?.status === 200 || response?.status === 201) {
        // Remove the poll from both feeds
        setFriendPulls((prev) => prev.filter((pull) => pull.id !== item.id));
        setForYouPulls((prev) => prev.filter((pull) => pull.id !== item.id));
        // showCustomAlertMessage('Success', 'Poll hidden from feed', 'success');
      } else {
        showCustomAlertMessage('Error', 'Failed to mark as not interested', 'danger');
      }
    } catch (error: any) {
      console.error('Not interested error:', error);
      showCustomAlertMessage('Error', error.message || 'An error occurred', 'danger');
    }
  }, [userData]);

  const handleFriendPullBlockUser = useCallback(async (item: FriendPullItem) => {
    if (!userData?.data?.tokens?.access || !item.creatorId) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('POST', (apiEndPoints as any).USER_BLOCK(item.creatorId), null, headers);

      if (response?.status === 200 || response?.status === 201) {
        // Remove all polls from this user from both feeds if blocked
        setFriendPulls((prev) => prev.filter((pull) => pull.creatorId !== item.creatorId));
        setForYouPulls((prev) => prev.filter((pull) => pull.creatorId !== item.creatorId));

        showCustomAlertMessage('Success', 'User blocked successfully', 'success');
      } else {
        showCustomAlertMessage('Error', 'Failed to block user', 'danger');
      }
    } catch (error: any) {
      console.error('Block user error:', error);
      showCustomAlertMessage('Error', error.message || 'An error occurred', 'danger');
    }
  }, [userData]);

  const handleFriendPullUnblockUser = useCallback(async (item: FriendPullItem) => {
    if (!userData?.data?.tokens?.access || !item.creatorId) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('POST', (apiEndPoints as any).USER_UNBLOCK(item.creatorId), null, headers);

      if (response?.status === 200 || response?.status === 201) {
        showCustomAlertMessage('Success', 'User unblocked successfully', 'success');
        // We don't necessarily need to refresh the feed immediately, 
        // but it might be good to fetch if we want to see their polls again.
        fetchFeed();
      } else {
        showCustomAlertMessage('Error', 'Failed to unblock user', 'danger');
      }
    } catch (error: any) {
      console.error('Unblock user error:', error);
      showCustomAlertMessage('Error', error.message || 'An error occurred', 'danger');
    }
  }, [userData, fetchFeed]);

  const handleFriendPullReport = useCallback(async (item: FriendPullItem, categories: string) => {
    if (!userData?.data?.tokens?.access || !item.id) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      // Map categories to API reasons
      const reasonMap: Record<string, string> = {
        'Spam': 'spam',
        'Sexual content': 'sexual_content',
        'Profanity': 'profanity',
        'Harassment': 'harassment',
        'Other': 'other',
      };

      // Take the first selected category that matches our map, or default to other
      const selectedReason = categories.split(', ')[0];
      const apiReason = reasonMap[selectedReason] || 'other';

      const payload = {
        reason: apiReason,
        detail: categories // Changed from 'details' to 'detail' for consistency
      };
      const response = await apiCall('POST', (apiEndPoints as any).POLL_REPORT(item.id), payload, headers);

      if (response?.status === 200 || response?.status === 201) {
        showCustomAlertMessage('Success', 'Poll reported successfully', 'success');
        // Optionally hide reported poll
        setFriendPulls((prev) => prev.filter((pull) => pull.id !== item.id));
        setForYouPulls((prev) => prev.filter((pull) => pull.id !== item.id));
      } else {
        showCustomAlertMessage('Error', response?.data?.message || 'Failed to report poll', 'danger');
      }
    } catch (error: any) {
      console.error('Report poll error:', error);
      showCustomAlertMessage('Error', error.message || 'An error occurred', 'danger');
    }
  }, [userData]);

  const handleFriendPullAvatarPress = useCallback((item: PollCardItem | FriendPullItem) => {
    console.log('Avatar pressed:', item.friendName, 'Creator ID:', item.creatorId);
    console.log("'''itemm", item)

    if (item.isGhost) {
      // In PollCard, we already show the safety modal. 
      // If this is called from FeedView directly, we should ensure logic is consistent.
      return;
    }

    if (item.creatorId) {
      shouldResetIndex.current = false;
      if (item.creatorId === String(userDataRef.current?.data?.user?.id)) {
        // @ts-ignore
        navigation.navigate('MainTabs', {
          screen: 'Profile',
          params: { pollId: item.id }
        });
      } else {
        // @ts-ignore
        navigation.navigate('OtherUserProfile', {
          userId: item.creatorId,
          userName: item.friendName,
          pollId: item.id
        });
      }
    }
  }, [navigation]);

  const handleCopyLink = useCallback(() => {
    // TODO: Implement clipboard copy
    // Clipboard.setString('https://pull.app/poll/123');
    // showCustomAlertMessage('Success', 'Link copied to clipboard', 'success');
  }, []);

  const handleShareTo = useCallback(() => {
    console.log('Share to');
    // Implement native share
    showCustomAlertMessage('Info', 'Share feature coming soon', 'info');
  }, []);

  const handleWhatsApp = useCallback(() => {
    console.log('WhatsApp');
    // Implement WhatsApp share
    showCustomAlertMessage('Info', 'WhatsApp share feature coming soon', 'info');
  }, []);

  const handleInstagram = useCallback(() => {
    console.log('Instagram');
    // Implement Instagram share
    showCustomAlertMessage('Info', 'Instagram share feature coming soon', 'info');
  }, []);

  const handleCopy = useCallback(() => {
    // TODO: Implement clipboard copy
    // Clipboard.setString('https://pull.app/poll/123');
    // showCustomAlertMessage('Success', 'Poll link copied', 'success');
  }, []);

  const handleFriendPullOptionSelect = useCallback(async (pullId: string, optionId: string) => {
    const accessToken = userDataRef.current?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const payload = { choice_id: optionId };
      const response = await apiCall('POST', (apiEndPoints as any).POLL_VOTE(pullId), payload, headers);

      if (response?.status === 200 || response?.status === 201) {
        // Update local state with vote results from API response
        const updatePulls = (prev: FriendPullItem[]) =>
          prev.map((pull) => {
            if (pull.id === pullId) {
              // Always use manual optimistic increment to handle async backend tallying
              const newTotalVotes = (pull.totalVotes || 0) + 1;
              const recalculatedOptions = pull.options.map((opt) => {
                const isSelected = opt.id === optionId;
                const newVoteCount = (opt.voteCount || 0) + (isSelected ? 1 : 0);
                return {
                  ...opt,
                  voteCount: newVoteCount,
                  percentage: newTotalVotes > 0 ? Math.round((newVoteCount / newTotalVotes) * 100) : 0,
                };
              });

              return {
                ...pull,
                selectedOptionId: optionId,
                hasVoted: true,
                options: recalculatedOptions,
                totalVotes: newTotalVotes,
              };
            }
            return pull;
          });

        setFriendPulls(updatePulls);
        setForYouPulls(updatePulls);

        // Track locally for persistence
        trackVotedPoll(pullId, optionId);
        setVotedPollIds(prev => new Set(prev).add(pullId));
        setVotedChoices(prev => ({ ...prev, [pullId]: optionId }));

        // showCustomAlertMessage('Success', 'Vote recorded successfully', 'success');
      } else {
        const errorMessage = response?.data?.message || 'Error voting on poll';
        if (errorMessage.toLowerCase().includes('already voted')) {
          forceShowResults(pullId);
        } else {
          showCustomAlertMessage('Error', errorMessage, 'danger');
        }
      }
    } catch (error: any) {
      console.error('Vote error:', error);
      const errorMessage = error?.response?.data?.message || error?.message || 'Error voting on poll';

      if (errorMessage.toLowerCase().includes('already voted')) {
        forceShowResults(pullId);
      } else {
        showCustomAlertMessage('Error', errorMessage, 'danger');
      }
    }
  }, []); // Stable handler

  const forceShowResults = useCallback((pullId: string) => {
    // Mark locally
    trackVotedPoll(pullId, 'true'); // 'true' means voted but option unknown
    setVotedPollIds(prev => new Set(prev).add(pullId));
    setVotedChoices(prev => ({ ...prev, [pullId]: 'true' }));

    // Update UI immediately
    const updatePulls = (prev: FriendPullItem[]) =>
      prev.map((pull) => pull.id === pullId ? { ...pull, hasVoted: true } : pull);

    setFriendPulls(updatePulls);
    setForYouPulls(updatePulls);
  }, []);

  const handleFriendPullToggleFavorite = useCallback(async (pullId: string) => {
    const accessToken = userDataRef.current?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('POST', (apiEndPoints as any).POLL_FAVORITE(pullId), null, headers);

      if (response?.status === 200 || response?.status === 201) {
        const updatePulls = (prev: FriendPullItem[]) =>
          prev.map((pull) =>
            pull.id === pullId
              ? {
                ...pull,
                isFavorite: response.data?.is_favorite !== undefined ? response.data.is_favorite : !pull.isFavorite
              }
              : pull
          );
        setFriendPulls(updatePulls);
        setForYouPulls(updatePulls);
      }
    } catch (error) {
      console.error('Toggle favorite error:', error);
    }
  }, []);

  const handleFriendPullToggleLike = useCallback(async (pullId: string) => {
    const accessToken = userDataRef.current?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('POST', (apiEndPoints as any).POLL_LIKE(pullId), null, headers);

      if (response?.status === 200 || response?.status === 201) {
        const updatePulls = (prev: FriendPullItem[]) =>
          prev.map((pull) =>
            pull.id === pullId
              ? {
                ...pull,
                isLiked: response.data?.is_liked !== undefined ? response.data.is_liked : !pull.isLiked,
                likes: pull.likes + (response.data?.is_liked ?? !pull.isLiked ? 1 : -1)
              }
              : pull
          );
        setFriendPulls(updatePulls);
        setForYouPulls(updatePulls);
      }
    } catch (error) {
      console.error('Toggle like error:', error);
    }
  }, []);

  // Comment handlers
  const handleFriendPullCommentUpdate = useCallback((pullId: string, delta: number = 1) => {
    const updatePulls = (prev: FriendPullItem[]) =>
      prev.map((pull) =>
        pull.id === pullId
          ? { ...pull, comments: Math.max(0, (pull.comments || 0) + delta) }
          : pull
      );
    setFriendPulls(updatePulls);
    setForYouPulls(updatePulls);
  }, []);

  const handleShareSuccess = useCallback((pullId: string) => {
    // 1. Update poll shares locally for immediate feedback
    const updateShares = (prev: FriendPullItem[]) =>
      prev.map((pull) =>
        pull.id === pullId ? { ...pull, shares: (pull.shares || 0) + 1 } : pull
      );
    setForYouPulls(updateShares);
    setFriendPulls(updateShares);

    // 2. Refresh conversations list to show the new share message
    fetchConversations();
  }, [fetchConversations]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        locations={[0, 0.5, 1]}
        style={styles.gradient}
      >
        <View style={styles.safeArea}>
          <FeedView
            activeTab={activeTab}
            isLoading={isFeedLoading}
            isConversationsLoading={isConversationsLoading}
            isRefreshing={isRefreshing}
            onRefresh={handleRefresh}
            onTabChange={handleTabChange}
            onMenuPress={handleMenuPress}
            onSearchPress={handleSearchPress}
            onFindFriendsPress={handleFindFriendsPress}
            unreadMessagesCount={unreadMessagesCount}
            friendPulls={friendPulls}
            forYouPulls={forYouPulls}
            forYouIndex={forYouIndex}
            friendsIndex={friendsIndex}
            onForYouIndexChange={setForYouIndex}
            onFriendsIndexChange={setFriendsIndex}
            onFriendPullPress={handleFriendPullPress}
            onFriendPullShare={handleFriendPullShare}
            onFriendPullMenu={handleFriendPullMenu}
            onFriendPullOptionSelect={handleFriendPullOptionSelect}
            onFriendPullToggleFavorite={handleFriendPullToggleFavorite}
            onFriendPullToggleLike={handleFriendPullToggleLike}
            onFriendPullForwardToGroup={handleFriendPullForwardToGroup}
            onFriendPullNotInterested={handleFriendPullNotInterested}
            onFriendPullBlockUser={handleFriendPullBlockUser}
            onFriendPullUnblockUser={handleFriendPullUnblockUser}
            onFriendPullReport={handleFriendPullReport}
            onFriendPullAvatarPress={handleFriendPullAvatarPress}
            onFriendPullCopyLink={handleCopyLink}
            onFriendPullShareTo={handleShareTo}
            onFriendPullWhatsApp={handleWhatsApp}
            onFriendPullInstagram={handleInstagram}
            onFriendPullCopy={handleCopy}
            onFriendPullDelete={handleDeletePull}
            onFriendPullCommentUpdate={handleFriendPullCommentUpdate}
            onShareSuccess={handleShareSuccess}
            onSwipeToTrending={() => navigation.navigate('FindFriends' as never)}
            pinnedMessages={pinnedMessages}
            conversations={conversations}
            messageSearchQuery={messageSearchQuery}
            autoOpenCommentsPollId={openComments ? pollId : undefined}
            onMessageSearchChange={handleMessageSearchChange}
            onMessagePlusPress={handleMessagePlusPress}
            onConversationPress={handleConversationPress}
            onConversationLongPress={handleConversationLongPress}
            onPinnedPress={handlePinnedPress}
            potdExpiresAt={potdExpiresAt}
            potdIsExpired={potdIsExpired}
            onForYouLoadMore={handleForYouLoadMore}
            onFriendsLoadMore={handleFriendsLoadMore}
            isForYouLoadingMore={isForYouLoadingMore}
            isFriendsLoadingMore={isFriendsLoadingMore}
          />
        </View>
      </LinearGradient>

      {/* Sidebar */}
      <Sidebar
        visible={sidebarVisible}
        onClose={handleCloseSidebar}
        onLogout={handleLogout}
        currentTab="Feed"
      />

      {/* New Message Modal */}
      <NewMessageModal
        visible={newMessageModalVisible}
        onClose={() => setNewMessageModalVisible(false)}
        onNewChat={handleNewChat}
        onNewGroup={handleNewGroup}
        onNewCommunity={handleNewCommunity}
      />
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

const FeedScreen = () => <FeedScreenInner />;

export default FeedScreen;
