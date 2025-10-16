import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  SectionList,
  RefreshControl,
  ListRenderItem,
  SectionListRenderItem,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BACK_GREY_ICON, STAR_FILLED_ICON, STAR_UNFILLED_ICON, FILTER_ICON } from '../../../../theme/constantImages';
import { styles } from './styles.tsx';

interface PullItem {
  id: string;
  timestamp: string;
  question: string;
  votes: number;
  comments: number;
  category: string;
  isFavorite: boolean;
}

interface PullSection {
  title: string;
  data: PullItem[];
}

interface PullOfTheDayViewProps {
  pullSections: PullSection[];
  isLoading: boolean;
  isRefreshing: boolean;
  onBack: () => void;
  onFilterPress: () => void;
  onRefresh: () => void;
  onToggleFavorite: (id: string) => void;
  onCardPress: (item: PullItem) => void;
  renderListEmpty: () => React.ReactElement | null;
}

const PullOfTheDayView: React.FC<PullOfTheDayViewProps> = ({
  pullSections,
  isLoading,
  isRefreshing,
  onBack,
  onFilterPress,
  onRefresh,
  onToggleFavorite,
  onCardPress,
  renderListEmpty,
}) => {
  const renderPullCard: SectionListRenderItem<PullItem, PullSection> = ({ item }) => {
    return (
      <View style={styles.cardWrapper}>
        {/* Timestamp - Outside the card */}
        <Text style={styles.timestamp}>{item.timestamp}</Text>

        {/* Card */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => onCardPress(item)}
          activeOpacity={0.8}
        >
          <View style={styles.cardContent}>
            {/* Question and Star */}
            <View style={styles.questionRow}>
              <Text style={styles.questionText} numberOfLines={2}>
                {item.question}
              </Text>
              <TouchableOpacity
                style={styles.starButton}
                onPress={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(item.id);
                  console.log('Toggled favorite for:', item.id, 'New state:', !item.isFavorite);
                }}
              >
                <Image 
                  source={item.isFavorite ? STAR_FILLED_ICON : STAR_UNFILLED_ICON}
                  style={styles.starIcon}
                  onError={() => console.log('Error loading icon for item:', item.id)}
                />
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.votesText}>{item.votes} <Text style={styles.lightText}>Votes</Text></Text>
              <Text style={styles.commentsText}>{item.comments} <Text style={styles.lightText}>Comments</Text></Text>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryIcon}>🏀</Text>
                <Text style={styles.categoryText}>{item.category}</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  const renderSectionHeader = ({ section }: { section: PullSection }) => {
    return (
      <View style={styles.sectionHeaderContainer}>
        <View style={styles.sectionHeaderLine} />
        <Text style={styles.sectionHeaderText}>{section.title}</Text>
        <View style={styles.sectionHeaderLine} />
      </View>
    );
  };

  const keyExtractor = (item: PullItem) => item.id;

  const renderEmpty = () => {
    if (isLoading) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Loading...</Text>
        </View>
      );
    }

    if (pullSections.length === 0 || pullSections.every(section => section.data.length === 0)) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No pulls available</Text>
          <Text style={styles.emptySubtext}>
            Check back later for the pull of the day
          </Text>
        </View>
      );
    }

    return null;
  };

  return (
    <>
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#0E2A42', '#0E1928', '#0E1015']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        locations={[0, 0.5, 1]}
        style={styles.headerGradient}
      >
        <View style={styles.statusBarSpacer} />
        
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Pull of the day</Text>
          <TouchableOpacity style={styles.filterButton} onPress={onFilterPress}>
            <Image source={FILTER_ICON} style={styles.filterIcon} />
          </TouchableOpacity>
        </View>
      </LinearGradient>
      
      <View style={styles.headerBorder} />

      {/* Content with SectionList */}
      <SectionList
        sections={pullSections}
        renderItem={renderPullCard}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={keyExtractor}
        contentContainerStyle={[
          styles.flatListContent,
          (pullSections.length === 0 || pullSections.every(s => s.data.length === 0)) && styles.flatListContentEmpty,
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor="#ffffff"
            colors={['#ffffff']}
          />
        }
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
        stickySectionHeadersEnabled={false}
      />
    </>
  );
};

export default PullOfTheDayView;
