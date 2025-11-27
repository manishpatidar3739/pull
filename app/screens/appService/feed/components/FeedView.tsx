import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Fonts } from '../../../../theme/Fonts';
import { MENU_ICON, SEARCH_ICON } from '../../../../theme/constantImages';
import { verticalScale } from '../../../../utils/scale';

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
  headerGradient: {
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
  },
  statusBarSpacer: {
    height: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight || 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'transparent',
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
    paddingBottom: 10,
    position: 'relative',
  },
  tabActive: {
    // Active tab styling
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -13,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#22c55e',
    borderRadius: 0,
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
    width: verticalScale(22),
    height: verticalScale(22),
    tintColor: '#97A3B6',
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

