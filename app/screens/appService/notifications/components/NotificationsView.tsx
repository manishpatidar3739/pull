import React from 'react';
import { View, Text, TouchableOpacity, Image, Platform, StatusBar, FlatList, RefreshControl, ListRenderItem } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { MENU_ICON, SEARCH_ICON, MENU_DOT_ICON } from '../../../../theme/constantImages';
import { styles } from './styles';
import { Notification } from '../index';

interface NotificationsViewProps {
  activeTab: 'all' | 'friend_requests';
  notifications: Notification[];
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  onMenuPress: () => void;
  onSearchPress: () => void;
  onMenuDotPress: () => void;
  onTabChange: (tab: 'all' | 'friend_requests') => void;
  onRefresh: () => void;
  renderNotificationItem: ListRenderItem<Notification>;
  renderListEmpty: () => React.ReactElement;
}

const NotificationsView: React.FC<NotificationsViewProps> = ({ 
  activeTab,
  notifications,
  isLoading,
  isRefreshing,
  error,
  onMenuPress, 
  onSearchPress, 
  onMenuDotPress,
  onTabChange,
  onRefresh,
  renderNotificationItem,
  renderListEmpty
}) => {
  const keyExtractor = (item: Notification) => item.id;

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
        {/* Status Bar Spacer */}
        <View style={styles.statusBarSpacer} />
        
        <View style={styles.header}>
          <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
            <Image source={MENU_ICON} style={styles.menuIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notifications</Text>
          <View style={styles.rightActions}>
            <TouchableOpacity style={styles.searchButton} onPress={onSearchPress}>
              <Image source={SEARCH_ICON} style={styles.searchIcon} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuDotButton} onPress={onMenuDotPress}>
              <Image source={MENU_DOT_ICON} style={styles.menuDotIcon} />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
      
      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity 
          style={styles.tab}
          onPress={() => onTabChange('all')}
        >
          <Text style={[
            styles.tabText, 
            activeTab === 'all' && styles.tabTextActive
          ]}>
            All Notifications
          </Text>
          {activeTab === 'all' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.tab}
          onPress={() => onTabChange('friend_requests')}
        >
          <Text style={[
            styles.tabText, 
            activeTab === 'friend_requests' && styles.tabTextActive
          ]}>
            Friend Requests
          </Text>
          {activeTab === 'friend_requests' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
      </View>

      {/* Tab Border */}
      <View style={styles.tabBorder} />

      {/* Content */}
      <FlatList
        data={notifications}
        renderItem={renderNotificationItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={[
          styles.flatListContent,
          notifications.length === 0 && styles.flatListContentEmpty
        ]}
        showsVerticalScrollIndicator={false}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
        ListEmptyComponent={renderListEmpty()}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor="#84CC16"
            colors={['#84CC16', '#2BA4BA', '#0B8DE9']}
            progressBackgroundColor="#1e2936"
          />
        }
      />
    </>
  );
};

export default NotificationsView;

