import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  RefreshControl,
  ListRenderItem,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { MENU_ICON, STAR_FILLED_ICON, STAR_UNFILLED_ICON, FILTER_ICON } from '../../../../theme/constantImages';
import { styles } from './styles';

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
}

interface ProfileViewProps {
  userProfile: UserProfile;
  userStats: UserStats;
  userPulls: PullItem[];
  isLoading: boolean;
  isRefreshing: boolean;
  onMenuPress: () => void;
  onEditProfile: () => void;
  onShareProfile: () => void;
  onFilterPress: () => void;
  onFollowersPress: () => void;
  onRefresh: () => void;
  onToggleFavorite: (id: string) => void;
  onCardPress: (item: PullItem) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({
  userProfile,
  userStats,
  userPulls,
  isLoading,
  isRefreshing,
  onMenuPress,
  onEditProfile,
  onShareProfile,
  onFilterPress,
  onFollowersPress,
  onRefresh,
  onToggleFavorite,
  onCardPress,
}) => {
  const renderPullCard: ListRenderItem<PullItem> = ({ item }) => {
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
                }}
              >
                <Image 
                  source={item.isFavorite ? STAR_FILLED_ICON : STAR_UNFILLED_ICON}
                  style={styles.starIcon}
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

  const keyExtractor = (item: PullItem) => item.id;

  const renderHeader = () => {
    return (
      <>
        {/* Profile Info Section */}
        <View style={styles.profileSection}>
          {/* Avatar */}
          <LinearGradient
            colors={['#4CAF50', '#2196F3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatarGradient}
          >
            <View style={styles.avatarInner}>
              <Text style={styles.avatarText}>{userProfile?.avatar}</Text>
            </View>
          </LinearGradient>

          {/* Username and Full Name */}
          <Text style={styles.username}>{userProfile?.username}</Text>
          <Text style={styles.fullName}>{userProfile?.fullName}</Text>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userStats.pullsCreated}</Text>
              <Text style={styles.statLabel}>Pulls Created</Text>
            </View>
            <View style={styles.statDivider} />
            <TouchableOpacity style={styles.statItem} onPress={onFollowersPress} activeOpacity={0.7}>
              <Text style={styles.statValue}>{userStats.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </TouchableOpacity>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userStats.votesReceived}</Text>
              <Text style={styles.statLabel}>Votes Received</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            <TouchableOpacity style={styles.actionButton} onPress={onEditProfile}>
              <Text style={styles.actionButtonText}>Edit Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={onShareProfile}>
              <Text style={styles.actionButtonText}>Share Profile</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Your Pulls Header */}
        <View style={styles.pullsHeader}>
          <Text style={styles.pullsHeaderText}>Your Pulls ({userPulls.length})</Text>
          <TouchableOpacity style={styles.filterButton} onPress={onFilterPress}>
            <Image source={FILTER_ICON} style={styles.filterIconImage} />
          </TouchableOpacity>
        </View>
      </>
    );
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
          <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
            <Image source={MENU_ICON} style={styles.menuIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>
      
      <View style={styles.headerBorder} />

      {/* Content */}
      <FlatList
        data={userPulls}
        renderItem={renderPullCard}
        keyExtractor={keyExtractor}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.flatListContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor="#ffffff"
            colors={['#ffffff']}
          />
        }
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
      />
    </>
  );
};

export default ProfileView;
