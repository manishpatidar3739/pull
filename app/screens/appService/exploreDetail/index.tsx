import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ExploreDetailView from './components/ExploreDetailView';
import { useNavigation, useRoute } from '@react-navigation/native';

interface PollOption {
  id: string;
  text: string;
  emoji: string;
  votes: number;
}

interface PollDetail {
  id: string;
  category: string;
  participantCount: number;
  userAvatar: string;
  isFavorite: boolean;
  question: string;
  options: PollOption[];
  totalVotes: number;
  commentsCount: number;
  sharesCount: number;
  isLocked: boolean;
}

const ExploreDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { categoryName = 'Politics Pull', participantCount = 50 } = (route.params as any) || {};

  const [pollDetail] = useState<PollDetail>({
    id: '1',
    category: categoryName,
    participantCount: participantCount,
    userAvatar: 'J',
    isFavorite: true,
    question: 'Which country do you think will have the most global influence in the next decade?',
    options: [
      { id: '1', text: 'United States', emoji: '🇺🇸', votes: 850 },
      { id: '2', text: 'China', emoji: '🇨🇳', votes: 705 },
    ],
    totalVotes: 1555,
    commentsCount: 432,
    sharesCount: 432,
    isLocked: true,
  });

  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(pollDetail.isFavorite);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handlePullOfTheDay = useCallback(() => {
    // @ts-ignore
    navigation.navigate('PullOfTheDay');
  }, [navigation]);

  const handleToggleFavorite = useCallback(() => {
    setIsFavorite((prev) => !prev);
  }, []);

  const handleSelectOption = useCallback((optionId: string) => {
    setSelectedOption(optionId);
    // Here you would submit the vote to the API
    console.log('Selected option:', optionId);
  }, []);

  const handleComments = useCallback(() => {
    console.log('Open comments');
    // Navigate to comments screen
  }, []);

  const handleShare = useCallback(() => {
    console.log('Share poll');
    // Open share modal
  }, []);

  const handleMenu = useCallback(() => {
    console.log('Open menu');
    // Show menu options
  }, []);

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
          <ExploreDetailView
            category={pollDetail.category}
            participantCount={pollDetail.participantCount}
            userAvatar={pollDetail.userAvatar}
            isFavorite={isFavorite}
            question={pollDetail.question}
            options={pollDetail.options}
            selectedOption={selectedOption}
            totalVotes={pollDetail.totalVotes}
            commentsCount={pollDetail.commentsCount}
            sharesCount={pollDetail.sharesCount}
            isLocked={pollDetail.isLocked}
            onBack={handleBack}
            onPullOfTheDay={handlePullOfTheDay}
            onToggleFavorite={handleToggleFavorite}
            onSelectOption={handleSelectOption}
            onComments={handleComments}
            onShare={handleShare}
            onMenu={handleMenu}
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

export default ExploreDetailScreen;

