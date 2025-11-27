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

const FeedScreen = () => {
  const navigation = useNavigation();
  const { signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('ForYou');
  const [sidebarVisible, setSidebarVisible] = useState(false);
  
  // Friend pulls data - only show when user has friends and friends have posted pulls
  const [friendPulls, setFriendPulls] = useState<FriendPullItem[]>([
    {
      id: '1',
      friendName: 'Jhon Edwert',
      question: 'Is it ethical to have children, knowing they will inherit world with climate change?',
      options: [
        { id: 'opt1', text: "Yes, it's a personal choice", percentage: 32 },
        { id: 'opt2', text: "No, it's morally questionable", percentage: 68 },
      ],
      views: 1555,
      comments: 432,
      shares: 432,
      isFavorite: false,
    },
  ]);

  // For You pulls data - Pull of the Day
  const [forYouPulls, setForYouPulls] = useState<FriendPullItem[]>([
    {
      id: 'foryou-1',
      friendName: 'Jhon Edwert',
      question: 'Is it ethical to have children, knowing they will inherit world with climate change?',
      options: [
        { id: 'opt1', text: "Yes, it's a personal choice", percentage: 32 },
        { id: 'opt2', text: "No, it's morally questionable", percentage: 68 },
      ],
      views: 1555,
      comments: 432,
      shares: 432,
      isFavorite: false,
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
          />
        </View>
      </LinearGradient>

      {/* Sidebar */}
      <Sidebar
        visible={sidebarVisible}
        onClose={handleCloseSidebar}
        onLogout={handleLogout}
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
