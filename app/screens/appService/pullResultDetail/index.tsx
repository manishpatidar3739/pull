import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import PullResultDetailView, { VoteUser } from './components/PullResultDetailView';
import { useNavigation, useRoute } from '@react-navigation/native';
import { USER_AVATAR_ICON } from '../../../theme/constantImages';
import { styles as detailStyles } from './components/styles';

const PullResultDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  
  // Get data from route params
  const optionText = (route.params as any)?.optionText || 'Yes, its a personal choice';
  const optionId = (route.params as any)?.optionId;

  const [activeFilter, setActiveFilter] = useState<'young' | 'old'>('young');
  const [refreshing, setRefreshing] = useState(false);

  // Mock data - in real app, this would come from API based on optionId and filter
  const allUsers: VoteUser[] = [
    {
      id: '1',
      name: 'Jhon Edwert',
      bio: '🥰🥰 Sunday Funday',
      avatar: 'user1',
      age: 25,
    },
    {
      id: '2',
      name: 'Nikki Jackson',
      bio: '👸 Princess',
      avatar: 'user2',
      age: 22,
    },
    {
      id: '3',
      name: 'Aiony Haust',
      bio: '🗼 Enjoy in Paris',
      avatar: 'user3',
      age: 30,
    },
    {
      id: '4',
      name: 'Nikki Jackson',
      bio: '❤️ In love',
      avatar: 'user4',
      age: 26,
    },
    {
      id: '5',
      name: 'Jhon Edwert',
      bio: '🥰🥰 Sunday Funday',
      avatar: 'user5',
      age: 24,
    },
    {
      id: '6',
      name: 'Nikki Jackson',
      bio: '👸 Princess',
      avatar: 'user6',
      age: 32,
    },
    {
      id: '7',
      name: 'Aiony Haust',
      bio: '🗼 Enjoy in Paris',
      avatar: 'user7',
      age: 27,
    },
    {
      id: '8',
      name: 'Nikki Jackson',
      bio: '❤️ In love',
      avatar: 'user8',
      age: 29,
    },
  ];

  const filteredUsers = allUsers.filter(user => {
    if (activeFilter === 'young') {
      return !user.age || user.age < 28;
    } else {
      return user.age && user.age >= 28;
    }
  });

  const youngCount = allUsers.filter(user => !user.age || user.age < 28).length;
  const oldCount = allUsers.filter(user => user.age && user.age >= 28).length;

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleFilterChange = useCallback((filter: 'young' | 'old') => {
    setActiveFilter(filter);
  }, []);

  const handleUserPress = useCallback((userId: string) => {
    // Navigate to other user profile
    // @ts-ignore
    navigation.navigate('OtherUserPofile', { userId });
  }, [navigation]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(() => resolve(undefined), 1000));
    setRefreshing(false);
  }, []);

  // Render Functions
  const renderUserItem = useCallback(({ item }: { item: VoteUser }) => {
    return (
      <View style={detailStyles.userItem}>
        <TouchableOpacity 
          style={detailStyles.userInfo}
          onPress={() => handleUserPress(item.id)}
          activeOpacity={0.7}
        >
          <View style={detailStyles.avatarContainer}>
            <Image
              source={USER_AVATAR_ICON}
              style={detailStyles.avatar}
              resizeMode="cover"
            />
          </View>
          <View style={detailStyles.textContainer}>
            <Text style={detailStyles.name}>{item.name}</Text>
            <Text style={detailStyles.bio} numberOfLines={2}>{item.bio}</Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  }, [handleUserPress]);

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
          <PullResultDetailView
            optionText={optionText}
            users={filteredUsers}
            refreshing={refreshing}
            activeFilter={activeFilter}
            onBack={handleBack}
            onRefresh={handleRefresh}
            onFilterChange={handleFilterChange}
            renderUserItem={renderUserItem}
            youngCount={youngCount}
            oldCount={oldCount}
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

export default PullResultDetailScreen;

