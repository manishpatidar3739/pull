import React from 'react';
import { View, Text, TouchableOpacity, FlatList, Image, TextInput, ListRenderItem, Platform, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { BACK_GREY_ICON, SEARCH_ICON, TRENDING_ICON } from '../../../../theme/constantImages';

export interface User {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  isFollowing: boolean;
  hasGreenBorder: boolean;
}

interface FindFriendsViewProps {
  activeTab: 'Pull' | 'User';
  onTabChange: (tab: 'Pull' | 'User') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onBack: () => void;
  users: User[];
  renderUserItem: ListRenderItem<User>;
}

const FindFriendsView: React.FC<FindFriendsViewProps> = ({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  onBack,
  users,
  renderUserItem,
}) => {
  const keyExtractor = (item: User) => item.id;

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
          
          {/* Search Bar */}
          <View style={styles.searchBar}>
            <Image source={SEARCH_ICON} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search.."
              placeholderTextColor="#9ca3af"
              value={searchQuery}
              onChangeText={onSearchChange}
            />
          </View>
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabChange('Pull')}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'Pull' && styles.tabTextActive
          ]}>
            Pull
          </Text>
          {activeTab === 'Pull' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabChange('User')}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'User' && styles.tabTextActive
          ]}>
            User
          </Text>
          {activeTab === 'User' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
      </View>

      {/* Tab Border */}
      <View style={styles.tabBorder} />

      {/* Content */}
      {activeTab === 'User' ? (
        <FlatList
          data={users}
          renderItem={renderUserItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.trendingHeader}>
              <Image source={TRENDING_ICON} style={styles.trendingIcon} />
              <Text style={styles.trendingText}>Trending User</Text>
            </View>
          }
        />
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>Pull content will appear here</Text>
        </View>
      )}
    </View>
  );
};

export default FindFriendsView;

