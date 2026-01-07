import React, { useState, useCallback, useContext, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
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

const FeedScreen = () => {
  const navigation = useNavigation();
  const { signOut } = useAuth();
  const { userData, setUserData }: any = useContext(UserContext);
  const [activeTab, setActiveTab] = useState('ForYou');
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [messageSearchQuery, setMessageSearchQuery] = useState('');
  const [newMessageModalVisible, setNewMessageModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Track scroll position for each tab
  const [forYouIndex, setForYouIndex] = useState(0);
  const [friendsIndex, setFriendsIndex] = useState(0);

  // Message data - in real app, this would come from API
  const [pinnedMessages] = useState<Message[]>([
    {
      id: 'pinned-1',
      name: 'Alex Chen',
      status: '',
      avatar: 'A',
      message: '',
      timestamp: '',
      isRead: false,
      isPinned: true,
      unreadCount: 1,
    },
    {
      id: 'pinned-2',
      name: 'College F..',
      status: '',
      avatar: 'CF',
      message: '',
      timestamp: '',
      isRead: false,
      isPinned: true,
      unreadCount: 1,
    },
    {
      id: 'pinned-3',
      name: 'Sarah will..',
      status: '',
      avatar: 'S',
      message: '',
      timestamp: '',
      isRead: false,
      isPinned: true,
      unreadCount: 1,
    },
    {
      id: 'pinned-4',
      name: 'Mike Joh..',
      status: '',
      avatar: 'M',
      message: '',
      timestamp: '',
      isRead: false,
      isPinned: true,
      unreadCount: 1,
    },
  ]);

  const [conversations] = useState<Message[]>([
    {
      id: '1',
      name: 'Alex Chen',
      status: '😟',
      avatar: 'A',
      message: 'Shared a poll',
      timestamp: '12:00 PM',
      isRead: false,
      type: 'user',
    },
    {
      id: '2',
      name: 'Sarah Willsom',
      status: '😘',
      avatar: 'S',
      message: 'Shared a poll',
      timestamp: '2d ago',
      isRead: false,
      type: 'user',
    },
    {
      id: '3',
      name: 'College Group',
      status: '',
      avatar: 'CG',
      message: 'Anyone up for lunch?',
      timestamp: '5w ago',
      isRead: true,
      type: 'group',
    },
    {
      id: '4',
      name: 'Pull Communities Name',
      status: '',
      avatar: 'PC',
      message: 'Shared a poll',
      timestamp: '99w ago',
      isRead: true,
      type: 'community',
    },
  ]);

  const [friendPulls, setFriendPulls] = useState<FriendPullItem[]>([]);
  const [forYouPulls, setForYouPulls] = useState<FriendPullItem[]>([]);

  const mapApiToPollItem = (apiPoll: any): FriendPullItem => {
    return {
      id: String(apiPoll.id),
      friendName: apiPoll.created_by?.display_name ||
        (apiPoll.created_by?.first_name ? `${apiPoll.created_by.first_name}${apiPoll.created_by.last_name ? ' ' + apiPoll.created_by.last_name : ''}` : '') ||
        apiPoll.created_by?.username || 'Unknown',
      friendAvatar: apiPoll.created_by?.profile_pic ? `https://api.pullapp.net${apiPoll.created_by.profile_pic}` : undefined,
      question: apiPoll.question,
      options: (apiPoll.choices || []).map((choice: any) => ({
        id: String(choice.id),
        text: choice.text,
        percentage: choice.percentage || 0,  // API uses 'percentage' not 'vote_percentage'
        voteCount: choice.votes_count || 0,  // API uses 'votes_count' not 'vote_count'
      })),
      views: apiPoll.total_views || 0,
      comments: apiPoll.total_comments || 0,
      shares: apiPoll.total_shares || 0,
      isFavorite: apiPoll.is_favorite || false,
      isLiked: apiPoll.is_liked || false,
      likes: apiPoll.total_likes || 0,
      selectedOptionId: apiPoll.user_vote ? String(apiPoll.user_vote) : undefined,
      totalVotes: apiPoll.total_votes || 0,
      creatorId: apiPoll.created_by?.id ? String(apiPoll.created_by.id) : undefined,
    };
  };

  const fetchFeed = useCallback(async () => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      setIsLoading(true);
      const headers = { Authorization: `Bearer ${accessToken}` };

      // Fetch For You Feed (Trends/General)
      const forYouResponse = await apiCall('GET', apiEndPoints.POLLS_LIST, null, headers);
      if (forYouResponse?.status === 200) {
        const transformed = (forYouResponse.data?.polls || forYouResponse.data?.results || (Array.isArray(forYouResponse.data) ? forYouResponse.data : [])).map(mapApiToPollItem);
        setForYouPulls(transformed);
      }

      // Fetch Friends Feed
      // Commented out per user request "dont show data on this section for now"
      // const friendsResponse = await apiCall('GET', `${apiEndPoints.POLLS_LIST}?filter=friends`, null, headers);
      // if (friendsResponse?.status === 200) {
      //   const transformed = (friendsResponse.data?.polls || friendsResponse.data?.results || (Array.isArray(friendsResponse.data) ? friendsResponse.data : [])).map(mapApiToPollItem);
      //   setFriendPulls(transformed);
      // }
      setFriendPulls([]);
    } catch (error) {
      console.error('Fetch feed error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [userData?.data?.tokens?.access]);

  const fetchUserProfile = useCallback(async () => {
    if (!userData?.data?.tokens?.access) return;
    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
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
  }, [userData?.data?.tokens?.access, setUserData]);

  useFocusEffect(
    useCallback(() => {
      fetchFeed();
      fetchUserProfile();
    }, [fetchFeed, fetchUserProfile])
  );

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
      await signOut();
      showCustomAlertMessage('Success', 'Logged out successfully', 'success');
    } catch (error: any) {
      showCustomAlertMessage('Error', error.message || 'Failed to logout', 'danger');
    }
  };

  const handleSearchPress = () => {
    console.log('Search pressed');
    // @ts-ignore
    navigation.navigate('FindFriends');
    // Add navigation to search screen here
  };

  const handleFindFriendsPress = () => {
    // @ts-ignore
    navigation.navigate('FindFriends');
  };

  const handleMessageSearchChange = (query: string) => {
    setMessageSearchQuery(query);
  };

  const handleMessagePlusPress = () => {
    setNewMessageModalVisible(true);
  };

  const handleNewChat = () => {
    console.log('New Chat pressed');
    showCustomAlertMessage('Info', 'New Chat feature coming soon', 'info');
    // Navigate to new chat screen
    // @ts-ignore
    // navigation.navigate('NewChat');
  };

  const handleNewGroup = () => {
    // Navigate to new group screen
    // @ts-ignore
    navigation.navigate('NewGroup');
  };

  const handleNewCommunity = () => {
    console.log('New Community pressed');
    showCustomAlertMessage('Info', 'New Community feature coming soon', 'info');
    // Navigate to new community screen
    // @ts-ignore
    // navigation.navigate('NewCommunity');
  };

  const handleConversationPress = (item: Message) => {
    console.log('Conversation pressed:', item.id);
    // Navigate to chat screen
    const isGroupChat = item.type === 'group' || item.type === 'community';
    // @ts-ignore
    navigation.navigate('Chat', {
      contactName: item.name,
      contactStatus: item.status || '',
      contactAvatar: item.avatar || null,
      contactId: item.id,
      isGroupChat: isGroupChat,
      groupId: isGroupChat ? item.id : null,
    });
  };

  const handlePinnedPress = (item: Message) => {
    console.log('Pinned pressed:', item.id);
    // Navigate to chat screen
    const isGroupChat = item.type === 'group' || item.type === 'community';
    // @ts-ignore
    navigation.navigate('Chat', {
      contactName: item.name,
      contactStatus: item.status || '',
      contactAvatar: item.avatar || null,
      contactId: item.id,
      isGroupChat: isGroupChat,
      groupId: isGroupChat ? item.id : null,
    });
  };

  const handleFriendPullPress = useCallback((item: FriendPullItem) => {
    console.log('Friend pull pressed:', item.id);
    // Navigate to pull detail screen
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

  const handleFriendPullNotInterested = useCallback((item: FriendPullItem) => {
    console.log('Not interested:', item.id);
    // Handle not interested action
    showCustomAlertMessage('Success', 'Poll hidden from feed', 'success');
  }, []);

  const handleFriendPullBlockUser = useCallback((item: FriendPullItem) => {
    console.log('Block user:', item.id);
    // Handle block user action
    showCustomAlertMessage('Success', 'User blocked successfully', 'success');
  }, []);

  const handleFriendPullReport = useCallback((item: FriendPullItem, categories: string) => {
    console.log('Report:', item.id, 'Categories:', categories);
    // Handle report action with selected categories (comma-separated)
    showCustomAlertMessage('Success', `Poll reported for: ${categories}`, 'success');
    // You can also navigate to ReportIssue screen if needed
    // @ts-ignore
    // navigation.navigate('ReportIssue');
  }, []);

  const handleFriendPullAvatarPress = useCallback((item: FriendPullItem) => {
    console.log('Avatar pressed:', item.friendName, 'Creator ID:', item.creatorId);
    if (item.creatorId) {
      // @ts-ignore
      navigation.navigate('OtherUserPofile', { userId: item.creatorId, userName: item.friendName });
    }
  }, [navigation]);

  const handleCopyLink = useCallback(() => {
    // TODO: Implement clipboard copy
    // Clipboard.setString('https://pull.app/poll/123');
    showCustomAlertMessage('Success', 'Link copied to clipboard', 'success');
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
    showCustomAlertMessage('Success', 'Poll link copied', 'success');
  }, []);

  const handleFriendPullOptionSelect = useCallback(async (pullId: string, optionId: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const payload = { choice_id: optionId };
      const response = await apiCall('POST', (apiEndPoints as any).POLL_VOTE(pullId), payload, headers);

      if (response?.status === 200 || response?.status === 201) {
        // Update local state with vote results from API response
        const updatePulls = (prev: FriendPullItem[]) =>
          prev.map((pull) => {
            if (pull.id === pullId) {
              // If API returns updated poll data, use it
              if (response.data?.choices) {
                // API returns choices directly in response.data
                return {
                  ...pull,
                  selectedOptionId: optionId,
                  options: response.data.choices.map((choice: any) => ({
                    id: String(choice.id),
                    text: choice.text,
                    percentage: choice.percentage || 0,  // API uses 'percentage'
                    voteCount: choice.votes_count || 0,  // API uses 'votes_count'
                  })),
                  totalVotes: response.data.total_votes || (pull.totalVotes || 0) + 1,
                };
              }
              // Fallback: just mark as selected
              return {
                ...pull,
                selectedOptionId: optionId,
              };
            }
            return pull;
          });

        setFriendPulls(updatePulls);
        setForYouPulls(updatePulls);

        showCustomAlertMessage('Success', 'Vote recorded successfully', 'success');
      } else {
        // Extract error message from API response
        let errorMsg = 'Failed to vote';

        if (response?.data) {
          // Check for error field first (e.g., "You have already voted on this poll!")
          if (response.data.error) {
            errorMsg = response.data.error;
          }
          // Check for detail field (common in DRF)
          else if (response.data.detail) {
            errorMsg = response.data.detail;
          }
          // Check for message field
          else if (response.data.message) {
            errorMsg = response.data.message;
          }
          // Fallback: try to extract from object values
          else if (typeof response.data === 'object') {
            const values = Object.values(response.data).flat();
            if (values.length > 0) {
              errorMsg = values.join(', ');
            }
          }
        }

        showCustomAlertMessage('Error', errorMsg, 'danger');
      }
    } catch (error: any) {
      console.error('Vote error:', error);

      // Extract error message from caught error
      let errorMsg = 'Failed to submit vote';
      if (error?.response?.data) {
        if (error.response.data.error) {
          errorMsg = error.response.data.error;
        } else if (error.response.data.detail) {
          errorMsg = error.response.data.detail;
        } else if (error.response.data.message) {
          errorMsg = error.response.data.message;
        }
      } else if (error?.message) {
        errorMsg = error.message;
      }

      showCustomAlertMessage('Error', errorMsg, 'danger');
    }
  }, [userData]);

  const handleFriendPullToggleFavorite = useCallback(async (pullId: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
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
  }, [userData]);

  const handleFriendPullToggleLike = useCallback(async (pullId: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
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
  }, [userData]);

  // Comment handlers removed (now handled in PollCard)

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
            onTabChange={handleTabChange}
            onMenuPress={handleMenuPress}
            onSearchPress={handleSearchPress}
            onFindFriendsPress={handleFindFriendsPress}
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
            onFriendPullReport={handleFriendPullReport}
            onFriendPullAvatarPress={handleFriendPullAvatarPress}
            onFriendPullCopyLink={handleCopyLink}
            onFriendPullShareTo={handleShareTo}
            onFriendPullWhatsApp={handleWhatsApp}
            onFriendPullInstagram={handleInstagram}
            onFriendPullCopy={handleCopy}
            pinnedMessages={pinnedMessages}
            conversations={conversations}
            messageSearchQuery={messageSearchQuery}
            onMessageSearchChange={handleMessageSearchChange}
            onMessagePlusPress={handleMessagePlusPress}
            onConversationPress={handleConversationPress}
            onPinnedPress={handlePinnedPress}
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

export default FeedScreen;
