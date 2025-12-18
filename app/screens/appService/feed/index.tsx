import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import FeedView, { FriendPullItem } from './components/FeedView';
import Sidebar from '../../../components/Sidebar';
import { useAuth } from '../../../contexts/Auth';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { Comment } from './components/CommentsModal';
import { Message } from './components/MessageSection';
import NewMessageModal from './components/NewMessageModal';

const FeedScreen = () => {
  const navigation = useNavigation();
  const { signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('ForYou');
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [messageSearchQuery, setMessageSearchQuery] = useState('');
  const [newMessageModalVisible, setNewMessageModalVisible] = useState(false);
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

  // Friend pulls data - only show when user has friends and friends have posted pulls
  const [friendPulls, setFriendPulls] = useState<FriendPullItem[]>([
    {
      id: 'friend-1',
      friendName: 'Sarah Williams',
      question: 'Should social media platforms be held accountable for spreading misinformation?',
      options: [
        { id: 'opt1', text: 'Yes, they need stricter regulations', percentage: 65 },
        { id: 'opt2', text: 'No, users are responsible', percentage: 35 },
      ],
      views: 2340,
      comments: 189,
      shares: 567,
      isFavorite: true,
    },
    {
      id: 'friend-2',
      friendName: 'Mike Johnson',
      question: 'Is remote work better than working in an office?',
      options: [
        { id: 'opt1', text: 'Yes, remote work is superior', percentage: 58 },
        { id: 'opt2', text: 'No, office work is better', percentage: 42 },
      ],
      views: 1890,
      comments: 234,
      shares: 321,
      isFavorite: false,
    },
    {
      id: 'friend-3',
      friendName: 'Alex Chen',
      question: 'Should AI development be paused for safety regulations?',
      options: [
        { id: 'opt1', text: 'Yes, we need more oversight', percentage: 45 },
        { id: 'opt2', text: 'No, innovation should continue', percentage: 55 },
      ],
      views: 3200,
      comments: 456,
      shares: 789,
      isFavorite: true,
    },
    {
      id: 'friend-4',
      friendName: 'Emma Davis',
      question: 'Is a four-day work week the future of employment?',
      options: [
        { id: 'opt1', text: 'Yes, it improves productivity', percentage: 72 },
        { id: 'opt2', text: 'No, five days is standard', percentage: 28 },
      ],
      views: 1456,
      comments: 278,
      shares: 432,
      isFavorite: false,
    },
    {
      id: 'friend-5',
      friendName: 'David Brown',
      question: 'Should college education be free for everyone?',
      options: [
        { id: 'opt1', text: 'Yes, education is a right', percentage: 61 },
        { id: 'opt2', text: 'No, it should remain paid', percentage: 39 },
      ],
      views: 2789,
      comments: 567,
      shares: 890,
      isFavorite: true,
    },
    {
      id: 'friend-6',
      friendName: 'Lisa Anderson',
      question: 'Is cryptocurrency a good long-term investment?',
      options: [
        { id: 'opt1', text: 'Yes, it has potential', percentage: 38 },
        { id: 'opt2', text: 'No, too volatile', percentage: 62 },
      ],
      views: 4123,
      comments: 890,
      shares: 1234,
      isFavorite: false,
    },
    {
      id: 'friend-7',
      friendName: 'Chris Wilson',
      question: 'Should streaming services have ads in premium plans?',
      options: [
        { id: 'opt1', text: 'No, premium should be ad-free', percentage: 85 },
        { id: 'opt2', text: 'Yes, if it keeps prices low', percentage: 15 },
      ],
      views: 1678,
      comments: 345,
      shares: 567,
      isFavorite: true,
    },
    {
      id: 'friend-8',
      friendName: 'Maria Garcia',
      question: 'Is universal basic income necessary in the age of automation?',
      options: [
        { id: 'opt1', text: 'Yes, it addresses job displacement', percentage: 54 },
        { id: 'opt2', text: 'No, it discourages work', percentage: 46 },
      ],
      views: 2987,
      comments: 678,
      shares: 901,
      isFavorite: false,
    },
    {
      id: 'friend-9',
      friendName: 'James Taylor',
      question: 'Should professional athletes be allowed to use performance-enhancing drugs?',
      options: [
        { id: 'opt1', text: 'No, it creates unfair advantage', percentage: 78 },
        { id: 'opt2', text: 'Yes, if monitored properly', percentage: 22 },
      ],
      views: 3456,
      comments: 789,
      shares: 1123,
      isFavorite: true,
    },
    {
      id: 'friend-10',
      friendName: 'Rachel Green',
      question: 'Is space exploration worth the cost when we have problems on Earth?',
      options: [
        { id: 'opt1', text: 'Yes, it drives innovation', percentage: 48 },
        { id: 'opt2', text: 'No, focus on Earth first', percentage: 52 },
      ],
      views: 2234,
      comments: 456,
      shares: 678,
      isFavorite: false,
    },
    {
      id: 'friend-11',
      friendName: 'Tom Martinez',
      question: 'Should voting be mandatory in democratic countries?',
      options: [
        { id: 'opt1', text: 'Yes, it strengthens democracy', percentage: 43 },
        { id: 'opt2', text: 'No, voting is a choice', percentage: 57 },
      ],
      views: 1890,
      comments: 321,
      shares: 543,
      isFavorite: true,
    },
    {
      id: 'friend-12',
      friendName: 'Jennifer Lee',
      question: 'Should pets be allowed in all workplaces?',
      options: [
        { id: 'opt1', text: 'Yes, it boosts morale', percentage: 56 },
        { id: 'opt2', text: 'No, it can be distracting', percentage: 44 },
      ],
      views: 1567,
      comments: 234,
      shares: 456,
      isFavorite: false,
    },
  ]);

  // For You pulls data - Pull of the Day (trending/general topics)
  const [forYouPulls, setForYouPulls] = useState<FriendPullItem[]>([
    {
      id: 'foryou-1',
      friendName: 'Climate Activist',
      question: 'Is it ethical to have children, knowing they will inherit world with climate change?',
      options: [
        { id: 'opt1', text: "Yes, it's a personal choice", percentage: 32 },
        { id: 'opt2', text: "No, it's morally questionable", percentage: 68 },
      ],
      views: 1555,
      comments: 3,
      shares: 432,
      isFavorite: false,
    },
    {
      id: 'foryou-2',
      friendName: 'Tech Enthusiast',
      question: 'Should we prioritize renewable energy over fossil fuels immediately?',
      options: [
        { id: 'opt1', text: 'Yes, climate action is urgent', percentage: 76 },
        { id: 'opt2', text: 'No, gradual transition is better', percentage: 24 },
      ],
      views: 4567,
      comments: 234,
      shares: 890,
      isFavorite: true,
    },
    {
      id: 'foryou-3',
      friendName: 'Food Critic',
      question: 'Is plant-based meat a viable alternative to traditional meat?',
      options: [
        { id: 'opt1', text: 'Yes, it tastes great', percentage: 41 },
        { id: 'opt2', text: 'No, nothing beats real meat', percentage: 59 },
      ],
      views: 2345,
      comments: 567,
      shares: 678,
      isFavorite: false,
    },
    {
      id: 'foryou-4',
      friendName: 'Fitness Guru',
      question: 'Should gym memberships be tax-deductible?',
      options: [
        { id: 'opt1', text: 'Yes, health is an investment', percentage: 68 },
        { id: 'opt2', text: 'No, it should be personal expense', percentage: 32 },
      ],
      views: 1789,
      comments: 345,
      shares: 456,
      isFavorite: true,
    },
    {
      id: 'foryou-5',
      friendName: 'Travel Blogger',
      question: 'Is sustainable tourism possible with mass travel?',
      options: [
        { id: 'opt1', text: 'Yes, with proper regulations', percentage: 52 },
        { id: 'opt2', text: 'No, they are incompatible', percentage: 48 },
      ],
      views: 3124,
      comments: 789,
      shares: 1123,
      isFavorite: false,
    },
    {
      id: 'foryou-6',
      friendName: 'Book Lover',
      question: 'Are physical books better than e-books?',
      options: [
        { id: 'opt1', text: 'Yes, nothing beats paper', percentage: 44 },
        { id: 'opt2', text: 'No, e-books are convenient', percentage: 56 },
      ],
      views: 1456,
      comments: 234,
      shares: 345,
      isFavorite: true,
    },
    {
      id: 'foryou-7',
      friendName: 'Movie Buff',
      question: 'Should streaming services release movies in theaters first?',
      options: [
        { id: 'opt1', text: 'Yes, theaters need support', percentage: 37 },
        { id: 'opt2', text: 'No, streaming is the future', percentage: 63 },
      ],
      views: 2789,
      comments: 456,
      shares: 678,
      isFavorite: false,
    },
    {
      id: 'foryou-8',
      friendName: 'Music Producer',
      question: 'Is AI-generated music a threat to human artists?',
      options: [
        { id: 'opt1', text: 'Yes, it devalues creativity', percentage: 49 },
        { id: 'opt2', text: 'No, it is just a tool', percentage: 51 },
      ],
      views: 3678,
      comments: 890,
      shares: 1234,
      isFavorite: true,
    },
    {
      id: 'foryou-9',
      friendName: 'Gaming Enthusiast',
      question: 'Should video games be considered an art form?',
      options: [
        { id: 'opt1', text: 'Yes, they are creative works', percentage: 71 },
        { id: 'opt2', text: 'No, they are just entertainment', percentage: 29 },
      ],
      views: 2234,
      comments: 567,
      shares: 789,
      isFavorite: false,
    },
    {
      id: 'foryou-10',
      friendName: 'Science Writer',
      question: 'Should gene editing be allowed for human enhancement?',
      options: [
        { id: 'opt1', text: 'Yes, with strict regulations', percentage: 35 },
        { id: 'opt2', text: 'No, it is too risky', percentage: 65 },
      ],
      views: 4123,
      comments: 901,
      shares: 1456,
      isFavorite: true,
    },
    {
      id: 'foryou-11',
      friendName: 'Fashion Designer',
      question: 'Is fast fashion destroying the environment?',
      options: [
        { id: 'opt1', text: 'Yes, it is unsustainable', percentage: 82 },
        { id: 'opt2', text: 'No, it makes fashion accessible', percentage: 18 },
      ],
      views: 1890,
      comments: 321,
      shares: 543,
      isFavorite: false,
    },
    {
      id: 'foryou-12',
      friendName: 'Entrepreneur',
      question: 'Should startups prioritize profit or social impact?',
      options: [
        { id: 'opt1', text: 'Social impact first', percentage: 46 },
        { id: 'opt2', text: 'Profit enables impact', percentage: 54 },
      ],
      views: 3456,
      comments: 678,
      shares: 901,
      isFavorite: true,
    },
  ]);

  // Mock comments data
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      userId: '1',
      userName: 'Alex Chen',
      text: 'This is exactly why we need stricter regulations on tech companies. They have too much power over our daily lives.',
      date: 'Jan 15',
      likes: 45,
      replies: [
        {
          id: '2',
          userId: '1',
          userName: 'Alex Chen',
          text: 'This is exactly why we need stricter regulations on tech companies. They have too much power over our daily lives.',
          date: 'Jan 15',
          likes: 30,
        },
        {
          id: '3',
          userId: '2',
          userName: 'Jhon Edwert',
          text: 'This is exactly why we need stricter regulations on tech companies. They have too much power over our..',
          date: 'Jan 15',
          likes: 15,
        },
      ],
    },
    {
      id: '4',
      userId: '4',
      userName: 'Jacky Chen',
      text: 'This is exactly why we need stricter regulations on tech companies. They have too much power over our daily lives.',
      date: 'Jan 15',
      likes: 45,
    },
  ]);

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
    console.log('Avatar pressed:', item.friendName);
    // Navigate to other user profile
    // @ts-ignore
    navigation.navigate('OtherUserPofile', { userId: item.id, userName: item.friendName });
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

  const handleFriendPullOptionSelect = useCallback((pullId: string, optionId: string) => {
    setFriendPulls((prev) =>
      prev.map((pull) =>
        pull.id === pullId ? { ...pull, selectedOptionId: optionId } : pull
      )
    );
    setForYouPulls((prev) =>
      prev.map((pull) =>
        pull.id === pullId ? { ...pull, selectedOptionId: optionId } : pull
      )
    );
  }, []);

  const handleFriendPullToggleFavorite = useCallback((pullId: string) => {
    setFriendPulls((prev) =>
      prev.map((pull) =>
        pull.id === pullId ? { ...pull, isFavorite: !pull.isFavorite } : pull
      )
    );
    setForYouPulls((prev) =>
      prev.map((pull) =>
        pull.id === pullId ? { ...pull, isFavorite: !pull.isFavorite } : pull
      )
    );
  }, []);

  const handleSendComment = useCallback((text: string) => {
    console.log('Sending comment:', text);
    const newComment: Comment = {
      id: Date.now().toString(),
      userId: 'current',
      userName: 'J',
      text,
      date: 'Jan 15',
      likes: 0,
    };
    setComments((prev) => [newComment, ...prev]);
    showCustomAlertMessage('Success', 'Comment posted', 'success');
  }, []);

  const handleReply = useCallback((commentId: string, text: string) => {
    console.log('Replying to comment:', commentId, text);
    setComments((prev) =>
      prev.map((comment) => {
        if (comment.id === commentId) {
          const newReply: Comment = {
            id: Date.now().toString(),
            userId: 'current',
            userName: 'J',
            text,
            date: 'Jan 15',
            likes: 0,
          };
          return {
            ...comment,
            replies: [...(comment.replies || []), newReply],
          };
        }
        return comment;
      })
    );
    showCustomAlertMessage('Success', 'Reply posted', 'success');
  }, []);

  const handleLike = useCallback((commentId: string) => {
    console.log('Liking comment:', commentId);
    setComments((prev) =>
      prev.map((comment) => {
        if (comment.id === commentId) {
          return { ...comment, likes: comment.likes + 1, isLiked: true };
        }
        if (comment.replies && Array.isArray(comment.replies)) {
          return {
            ...comment,
            replies: comment.replies.map((reply) =>
              reply.id === commentId
                ? { ...reply, likes: (reply.likes || 0) + 1, isLiked: true }
                : reply
            ),
          };
        }
        return comment;
      })
    );
  }, []);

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
            comments={comments}
            onFriendPullSendComment={handleSendComment}
            onFriendPullReply={handleReply}
            onFriendPullLike={handleLike}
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
