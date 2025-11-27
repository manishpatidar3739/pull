import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { MENU_ICON, SEARCH_ICON, REQUEST_ICON } from '../../../../theme/constantImages';
import { colors } from '../../../../theme/colors';
import { styles } from './styles';

interface FeedViewProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onMenuPress: () => void;
  onSearchPress: () => void;
  onFindFriendsPress?: () => void;
}

const FeedView: React.FC<FeedViewProps> = ({
  activeTab,
  onTabChange,
  onMenuPress,
  onSearchPress,
  onFindFriendsPress,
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
          <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
            <Image source={MENU_ICON} style={styles.menuIcon} />
          </TouchableOpacity>
          
          <View style={styles.tabsContainer}>
            <TouchableOpacity 
              style={styles.tab}
              onPress={() => onTabChange('Message')}
            >
              <Text style={[
                styles.tabText, 
                activeTab === 'Message' && styles.tabTextActive
              ]}>
                Message
              </Text>
              {activeTab === 'Message' && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.tab, activeTab === 'ForYou' && styles.tabActive]}
              onPress={() => onTabChange('ForYou')}
            >
              <Text style={[
                styles.tabText, 
                activeTab === 'ForYou' && styles.tabTextActive
              ]}>
                For You
              </Text>
              {activeTab === 'ForYou' && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.tab}
              onPress={() => onTabChange('Friends')}
            >
              <Text style={[
                styles.tabText, 
                activeTab === 'Friends' && styles.tabTextActive
              ]}>
                Friends
              </Text>
              {activeTab === 'Friends' && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity style={styles.searchButton} onPress={onSearchPress}>
            <Image source={SEARCH_ICON} style={styles.searchIcon} />
          </TouchableOpacity>
        </View>
      </LinearGradient>
      
      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Content Area */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'Friends' ? (
          <View style={styles.friendsEmptyState}>
            {/* Friends Icon */}
            <View style={styles.friendsIconContainer}>
              <Image 
                source={REQUEST_ICON} 
                style={styles.friendsIcon}
                resizeMode="contain"
              />
            </View>
            
            {/* Main Message */}
            <Text style={styles.friendsEmptyTitle}>No Friend Polls Yet</Text>
            
            {/* Subtext */}
            <Text style={styles.friendsEmptySubtext}>
              Follow friends to see their polls here
            </Text>
            
            {/* Find Friends Button */}
            <TouchableOpacity
              style={styles.findFriendsButton}
              onPress={onFindFriendsPress}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                locations={[0, 0.5, 1]}
                style={styles.findFriendsButton}
              >
                <Text style={styles.findFriendsPlusIcon}>+</Text>
                <Text style={styles.findFriendsButtonText}>Find Friends</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>Feed content will appear here</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default FeedView;

