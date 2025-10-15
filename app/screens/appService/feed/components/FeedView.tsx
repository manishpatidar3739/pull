import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { MENU_ICON, SEARCH_ICON } from '../../../../theme/constantImages';

interface FeedViewProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onMenuPress: () => void;
  onSearchPress: () => void;
}

const FeedView: React.FC<FeedViewProps> = ({
  activeTab,
  onTabChange,
  onMenuPress,
  onSearchPress,
}) => {
  return (
    <View style={styles.container}>
      {/* Header */}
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

      {/* Content Area */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>Feed content will appear here</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  menuButton: {
    padding: 8,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    width: 24,
    height: 24,
    tintColor: '#ffffff',
  },
  tabsContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    gap: 32,
    paddingHorizontal: 16,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 4,
    position: 'relative',
  },
  tabActive: {
    // Active tab styling
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#22c55e',
    borderRadius: 2,
  },
  tabText: {
    color: '#9ca3af',
    fontSize: 16,
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  tabTextActive: {
    color: '#22c55e',
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  searchButton: {
    padding: 8,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchIcon: {
    width: 20,
    height: 20,
    tintColor: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 100,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyStateText: {
    color: '#9ca3af',
    fontSize: 16,
    fontFamily: Fonts.regular,
  },
});

export default FeedView;

