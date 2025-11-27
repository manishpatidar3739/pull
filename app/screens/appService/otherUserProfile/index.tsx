import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import OtherUserProfileView from './components/OtherUserProfileView';
import UserProfileActionsModal from './components/UserProfileActionsModal';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

interface PullItem {
  id: string;
  timestamp: string;
  question: string;
  votes: number;
  comments: number;
  category: string;
  isFavorite: boolean;
}

interface UserStats {
  pullsCreated: number;
  followers: string;
  votesReceived: string;
}

interface UserProfile {
  username: string;
  fullName: string;
  avatar: string;
  isFollowing: boolean;
}

const OtherUserProfileScreen = ({ navigation, route }: any) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [pullsSearchQuery, setPullsSearchQuery] = useState('');
  const [userActionsModalVisible, setUserActionsModalVisible] = useState(false);

  // Get user data from route params or use default
  const userId = route?.params?.userId || 'jhon.anderson';

  const [userProfile, setUserProfile] = useState<UserProfile>({
    username: 'jhon.anderson',
    fullName: 'Jhon Anderson',
    avatar: 'JA',
    isFollowing: false,
  });

  const [userStats] = useState<UserStats>({
    pullsCreated: 5,
    followers: '2K+',
    votesReceived: '20K+',
  });

  const [userPulls, setUserPulls] = useState<PullItem[]>([
    {
      id: '1',
      timestamp: 'Today | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: 'Sports',
      isFavorite: false,
    },
    {
      id: '2',
      timestamp: '23 Sep, 25 | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: 'Sports',
      isFavorite: false,
    },
    {
      id: '3',
      timestamp: '22 Sep, 25 | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: 'Sports',
      isFavorite: false,
    },
    {
      id: '4',
      timestamp: '21 Sep, 25 | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: 'Sports',
      isFavorite: true,
    },
    {
      id: '5',
      timestamp: '20 Sep, 25 | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: 'Sports',
      isFavorite: true,
    },
  ]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleMenuPress = useCallback(() => {
    setUserActionsModalVisible(true);
  }, []);

  const handleCloseUserActionsModal = useCallback(() => {
    setUserActionsModalVisible(false);
  }, []);

  const handleShareProfile = useCallback(() => {
    console.log('Share profile');
    showCustomAlertMessage('Info', 'Share profile feature coming soon', 'info');
  }, []);

  const handleBlockUser = useCallback(() => {
    console.log('Block user');
    showCustomAlertMessage('Success', 'User blocked successfully', 'success');
  }, []);

  const handleReportUser = useCallback(() => {
    console.log('Report user');
    // @ts-ignore
    navigation.navigate('ReportIssue');
  }, [navigation]);

  const handleFollow = useCallback(() => {
    setUserProfile((prev) => ({
      ...prev,
      isFollowing: !prev.isFollowing,
    }));
    showCustomAlertMessage(
      'Success',
      userProfile.isFollowing ? 'Unfollowed successfully' : 'Following now',
      'success'
    );
  }, [userProfile.isFollowing]);

  const handleMessage = useCallback(() => {
    console.log('Message button pressed');
    // Navigate to message screen
    showCustomAlertMessage('Info', 'Message feature coming soon', 'info');
  }, []);

  const handleFollowersPress = useCallback(() => {
    // @ts-ignore
    navigation.navigate('Followers');
  }, [navigation]);

  const handleFilterPress = useCallback(() => {
    console.log('Filter pressed');
    // Open filter modal
  }, []);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      // Simulate API call
      await new Promise<void>((resolve) => {
        setTimeout(() => resolve(), 1500);
      });
    } catch (error) {
      console.error('Refresh error:', error);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const handleToggleFavorite = useCallback((id: string) => {
    setUserPulls((prevPulls) =>
      prevPulls.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  }, []);

  const handleCardPress = useCallback((item: PullItem) => {
    console.log('Card pressed:', item.id);
    // Navigate to poll details
  }, []);

  // Filter pulls based on search query
  const filteredPulls = userPulls.filter((pull) =>
    pull.question.toLowerCase().includes(pullsSearchQuery.toLowerCase()) ||
    pull.category.toLowerCase().includes(pullsSearchQuery.toLowerCase())
  );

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
          <OtherUserProfileView
            userProfile={userProfile}
            userStats={userStats}
            userPulls={filteredPulls}
            totalPullsCount={userPulls.length}
            isLoading={isLoading}
            isRefreshing={isRefreshing}
            onBack={handleBack}
            onMenuPress={handleMenuPress}
            onFollow={handleFollow}
            onMessage={handleMessage}
            onFilterPress={handleFilterPress}
            onFollowersPress={handleFollowersPress}
            onRefresh={handleRefresh}
            onToggleFavorite={handleToggleFavorite}
            onCardPress={handleCardPress}
            pullsSearchQuery={pullsSearchQuery}
            onPullsSearchChange={setPullsSearchQuery}
          />
        </View>
      </LinearGradient>

      {/* User Profile Actions Modal */}
      <UserProfileActionsModal
        visible={userActionsModalVisible}
        onClose={handleCloseUserActionsModal}
        onShare={handleShareProfile}
        onBlock={handleBlockUser}
        onReport={handleReportUser}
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

export default OtherUserProfileScreen;


