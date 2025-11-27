import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { BACK_GREY_ICON, STAR_FILLED_ICON, STAR_UNFILLED_ICON } from '../../../../theme/constantImages';

interface PollOption {
  id: string;
  text: string;
  emoji: string;
  votes: number;
}

interface ExploreDetailViewProps {
  category: string;
  participantCount: number;
  userAvatar: string;
  isFavorite: boolean;
  question: string;
  options: PollOption[];
  selectedOption: string | null;
  totalVotes: number;
  commentsCount: number;
  sharesCount: number;
  isLocked: boolean;
  onBack: () => void;
  onPullOfTheDay: () => void;
  onToggleFavorite: () => void;
  onSelectOption: (optionId: string) => void;
  onComments: () => void;
  onShare: () => void;
  onMenu: () => void;
}

const ExploreDetailView: React.FC<ExploreDetailViewProps> = ({
  category,
  participantCount,
  userAvatar,
  isFavorite,
  question,
  options,
  selectedOption,
  totalVotes,
  commentsCount,
  sharesCount,
  isLocked,
  onBack,
  onPullOfTheDay,
  onToggleFavorite,
  onSelectOption,
  onComments,
  onShare,
  onMenu,
}) => {
  return (
    <View style={styles.container}>
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#0E2A42', '#0E1928', '#0E1015']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        locations={[0, 0.5, 1]}
        style={styles.headerGradient}
      >
        {/* Status Bar Spacer */}
        <View style={styles.statusBarSpacer} />
        
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{category} (+{participantCount})</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Content */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Pull of the Day Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.pullOfDayButton}
            onPress={onPullOfTheDay}
            activeOpacity={0.8}
          >
            <Text style={styles.pullOfDayButtonText}>PULL OF THE DAY</Text>
          </TouchableOpacity>
        </View>

        {/* Poll Card */}
        <View style={styles.pollCard}>
          {/* Header Row */}
          <View style={styles.pollHeader}>
            <View style={styles.avatarContainer}>
              <Text style={styles.avatarText}>{userAvatar}</Text>
            </View>
            <TouchableOpacity 
              style={styles.favoriteButton}
              onPress={onToggleFavorite}
              activeOpacity={0.7}
            >
              <Image 
                source={isFavorite ? STAR_FILLED_ICON : STAR_UNFILLED_ICON}
                style={styles.starIcon}
              />
            </TouchableOpacity>
          </View>

          {/* Question */}
          <Text style={styles.question}>{question}</Text>

          {/* Options */}
          <View style={styles.optionsContainer}>
            {options.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.optionButton,
                  selectedOption === option.id && styles.optionButtonSelected,
                ]}
                onPress={() => onSelectOption(option.id)}
                activeOpacity={0.7}
              >
                <View style={styles.radioButton}>
                  {selectedOption === option.id && <View style={styles.radioButtonInner} />}
                </View>
                <Text style={styles.optionText}>
                  {option.text} {option.emoji}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Footer Stats */}
          <View style={styles.pollFooter}>
            <View style={styles.statItem}>
              <Text style={styles.statIcon}>📊</Text>
              <Text style={styles.statText}>{totalVotes.toLocaleString()}</Text>
            </View>

            <TouchableOpacity 
              style={styles.statItem}
              onPress={onComments}
              activeOpacity={0.7}
            >
              <Text style={styles.statIcon}>💬</Text>
              <Text style={styles.statText}>{commentsCount}</Text>
              {isLocked && <Text style={styles.lockIcon}>🔒</Text>}
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.statItem}
              onPress={onShare}
              activeOpacity={0.7}
            >
              <Text style={styles.statIcon}>📤</Text>
              <Text style={styles.statText}>{sharesCount}</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.menuButton}
              onPress={onMenu}
              activeOpacity={0.7}
            >
              <Text style={styles.menuIcon}>⋮</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ExploreDetailView;

