import React, { useState, useCallback, useMemo } from 'react';
import { View, StyleSheet, StatusBar, TouchableOpacity, Image, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FindFriendsView, { User } from './components/FindFriendsView';
import { useNavigation } from '@react-navigation/native';
import { USER_AVATAR_ICON, STAR_FILLED_ICON, STAR_UNFILLED_ICON } from '../../../theme/constantImages';
import { styles as findFriendsStyles } from './components/styles';
import { styles as pullStyles } from '../exploreDetail/components/styles';

export interface PullItem {
  id: string;
  timestamp: string;
  question: string;
  votes: number;
  comments: number;
  category: string;
  isFavorite: boolean;
}

const FindFriendsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState<'Pull' | 'User'>('Pull');
  const [searchQuery, setSearchQuery] = useState('');

  const [pulls, setPulls] = useState<PullItem[]>([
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
      timestamp: '20 Sep, 25 | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: 'Sports',
      isFavorite: true,
    },
    {
      id: '4',
      timestamp: '23 Sep, 25 | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: 'Sports',
      isFavorite: true,
    },
    {
      id: '5',
      timestamp: '23 Sep, 25 | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: 'Sports',
      isFavorite: true,
    },
    {
      id: '6',
      timestamp: '23 Sep, 25 | 10:00 am',
      question: 'Is it ethical to have children, knowing they will inherit a world...',
      votes: 1088,
      comments: 345,
      category: 'Sports',
      isFavorite: true,
    },
  ]);

  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: false,
    },
    {
      id: '2',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: false,
    },
    {
      id: '3',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: true,
    },
    {
      id: '4',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: true,
      hasGreenBorder: false,
    },
    {
      id: '5',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: true,
    },
    {
      id: '6',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: true,
      hasGreenBorder: false,
    },
    {
      id: '7',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: false,
    },
    {
      id: '8',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: true,
    },
    {
      id: '9',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: true,
      hasGreenBorder: false,
    },
    {
      id: '10',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: false,
    },
    {
      id: '11',
      name: 'Jhon Edwert',
      bio: '😊😊😊 Fall in Love',
      avatar: 'entertainment',
      isFollowing: false,
      hasGreenBorder: false,
    },
  ]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleFollow = useCallback((userId: string) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === userId ? { ...user, isFollowing: !user.isFollowing } : user
      )
    );
  }, []);

  const handleMessage = useCallback((userId: string) => {
    console.log('Message user:', userId);
    // Navigate to message screen
  }, []);

  const handleUserPress = useCallback((userId: string) => {
    // @ts-ignore
    navigation.navigate('OtherUserPofile', { userId });
  }, [navigation]);

  const handleToggleFavorite = useCallback((id: string) => {
    setPulls((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  }, []);

  const handleCardPress = useCallback((item: PullItem) => {
    console.log('Card pressed:', item.id);
    // Navigate to poll details
  }, []);

  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  // Filter pulls based on search query
  const filteredPulls = useMemo(() => {
    if (!searchQuery.trim()) {
      return pulls;
    }
    const query = searchQuery.toLowerCase().trim();
    return pulls.filter((pull) => 
      pull.question.toLowerCase().includes(query) ||
      pull.category.toLowerCase().includes(query)
    );
  }, [pulls, searchQuery]);

  // Filter users based on search query
  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) {
      return users;
    }
    const query = searchQuery.toLowerCase().trim();
    return users.filter((user) => 
      user.name.toLowerCase().includes(query) ||
      user.bio.toLowerCase().includes(query)
    );
  }, [users, searchQuery]);

  // Render Functions
  const renderPullCard = useCallback(({ item }: { item: PullItem }) => {
    return (
      <View style={pullStyles.cardWrapper}>
        {/* Timestamp - Outside the card */}
        <Text style={pullStyles.timestamp}>{item.timestamp}</Text>

        {/* Card */}
        <TouchableOpacity
          style={pullStyles.card}
          onPress={() => handleCardPress(item)}
          activeOpacity={0.8}
        >
          <View style={pullStyles.cardContent}>
            {/* Question and Star */}
            <View style={pullStyles.questionRow}>
              <Text style={pullStyles.questionText} numberOfLines={2}>
                {item.question}
              </Text>
              <TouchableOpacity
                style={pullStyles.starButton}
                onPress={(e) => {
                  e.stopPropagation();
                  handleToggleFavorite(item.id);
                }}
              >
                <Image 
                  source={item.isFavorite ? STAR_FILLED_ICON : STAR_UNFILLED_ICON}
                  style={pullStyles.starIcon}
                />
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <View style={pullStyles.footer}>
              <Text style={pullStyles.votesText}>{item.votes} <Text style={pullStyles.lightText}>Votes</Text></Text>
              <Text style={pullStyles.commentsText}>{item.comments} <Text style={pullStyles.lightText}>Comments</Text></Text>
              <View style={pullStyles.categoryBadge}>
                <Text style={pullStyles.categoryIcon}>🏀</Text>
                <Text 
                  style={pullStyles.categoryText}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {item.category}
                </Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  }, [handleCardPress, handleToggleFavorite]);

  const renderUserItem = useCallback(({ item }: { item: User }) => {
    return (
      <View style={findFriendsStyles.userItem}>
        <TouchableOpacity 
          style={findFriendsStyles.userInfo}
          onPress={() => handleUserPress(item.id)}
          activeOpacity={0.7}
        >
          <View style={[
            findFriendsStyles.avatarContainer,
            item.hasGreenBorder && findFriendsStyles.avatarContainerGreen
          ]}>
            <Image
              source={USER_AVATAR_ICON}
              style={findFriendsStyles.avatar}
              resizeMode="cover"
            />
          </View>
          <View style={findFriendsStyles.textContainer}>
            <Text style={findFriendsStyles.name}>{item.name}</Text>
            <Text style={findFriendsStyles.bio} numberOfLines={2}>{item.bio}</Text>
          </View>
        </TouchableOpacity>

        <View style={findFriendsStyles.buttonsContainer}>
          {item.isFollowing ? (
            <TouchableOpacity
              style={findFriendsStyles.messageButton}
              onPress={() => handleMessage(item.id)}
              activeOpacity={0.7}
            >
              <Text style={findFriendsStyles.messageButtonText}>Message</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={findFriendsStyles.followButton}
              onPress={() => handleFollow(item.id)}
              activeOpacity={0.7}
            >
              <Text style={findFriendsStyles.followButtonText}>Follow</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }, [handleFollow, handleMessage, handleUserPress]);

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
          <FindFriendsView
            activeTab={activeTab}
            onTabChange={setActiveTab}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onClearSearch={handleClearSearch}
            onBack={handleBack}
            users={filteredUsers}
            renderUserItem={renderUserItem}
            pulls={filteredPulls}
            renderPullCard={renderPullCard}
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

export default FindFriendsScreen;

