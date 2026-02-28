import React, { useState, useCallback, useEffect, useContext } from 'react';
import { View, StyleSheet, StatusBar, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import PullResultDetailView, { VoteUser } from './components/PullResultDetailView';
import { useNavigation, useRoute } from '@react-navigation/native';
import { USER_AVATAR_ICON } from '../../../theme/constantImages';
import { styles as detailStyles } from './components/styles';
import { apiCall } from '../../../utils/httpClient';
import { UserContext } from '../../../utils/UserContext';

const PullResultDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // Get data from route params
  const optionText = (route.params as any)?.optionText || 'Yes, its a personal choice';
  const optionId = (route.params as any)?.optionId;
  const pollId = (route.params as any)?.pollId;

  const [activeFilter, setActiveFilter] = useState<'young' | 'old'>('young');
  const [refreshing, setRefreshing] = useState(false);
  const [allUsers, setAllUsers] = useState<VoteUser[]>([]);
  const [loading, setLoading] = useState(true);
  const { userData, setUserData }: any = useContext(UserContext);

  const userDataRef = React.useRef(userData);

  useEffect(() => {
    userDataRef.current = userData;
  }, [userData]);
  const fetchVoters = useCallback(async () => {
    if (!pollId) return;
    try {
      const accessToken = userDataRef.current?.data?.tokens?.access;

      const headers = { Authorization: `Bearer ${accessToken}` };

      const response = await apiCall('GET', `polls/${pollId}/voters/`, null, headers);
      if (response && response.data) {
        // Find the specific option data
        // If optionId is passed, use it. Otherwise, maybe aggregate all? 
        // But usually this screen is for a specific option.
        // Let's look for matching option.
        let targetVoters = [];

        if (optionId) {
          const optionData = response.data.find((opt: any) => String(opt.id) === String(optionId));
          targetVoters = optionData?.voters || [];
        } else {
          // Fallback: collect all voters if no specific option selected (though UI implies specific)
          targetVoters = response.data.flatMap((opt: any) => opt.voters || []);
        }

        const voters = targetVoters.map((voter: any) => {
          const firstName = voter.first_name || '';
          const lastName = voter.last_name || '';
          const name = (firstName + ' ' + lastName).trim() || voter.name || voter.username || 'Unknown User';
          const profilePic = voter.profile_pic || voter.profile_image || voter.avatar;
          const avatarUrl = profilePic ? (profilePic.startsWith('http') ? profilePic : `https://api.pullapp.net${profilePic}`) : null;

          return {
            id: voter.id?.toString() || Math.random().toString(),
            name: name,
            bio: voter.bio || '',
            email: voter.email || '',
            avatar: avatarUrl,
            initials: (firstName || name).charAt(0).toUpperCase(),
            age: voter.age || 0,
          };
        });
        setAllUsers(voters);
      }
    } catch (error) {
      console.log('Error fetching voters:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [pollId]);

  React.useEffect(() => {
    fetchVoters();
  }, [fetchVoters]);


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

  const handleUserPress = useCallback((userId: string, userName: string) => {
    if (String(userId) === String(userDataRef.current?.data?.user?.id)) {
      // @ts-ignore
      navigation.navigate('MainTabs', { screen: 'Profile' });
    } else {
      // @ts-ignore
      navigation.navigate('OtherUserPofile', { userId, userName });
    }
  }, [navigation]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchVoters();
    setRefreshing(false);
  }, [fetchVoters]);

  // Render Functions
  const renderUserItem = useCallback(({ item }: { item: VoteUser }) => {
    return (
      <View style={detailStyles.userItem}>
        <TouchableOpacity
          style={detailStyles.userInfo}
          onPress={() => handleUserPress(item.id, item.name)}
          activeOpacity={0.7}
        >
          <View style={[detailStyles.avatarContainer, !item.avatar && { backgroundColor: '#3a4a5c', justifyContent: 'center', alignItems: 'center' }]}>
            {item.avatar ? (
              <Image
                source={{ uri: item.avatar }}
                style={detailStyles.avatar}
                resizeMode="cover"
              />
            ) : (
              <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold' }}>
                {item.initials}
              </Text>
            )}
          </View>
          <View style={detailStyles.textContainer}>
            <Text style={detailStyles.name}>{item.name}</Text>
            <Text style={detailStyles.bio} numberOfLines={2}>{item.email}</Text>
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

