import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, TouchableOpacity, Text, Image, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Sidebar from '../../../components/Sidebar';
import NotificationsView from './components/NotificationsView';
import NotificationOptionsModal from './components/NotificationOptionsModal';
import { useAuth } from '../../../contexts/Auth';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { styles as notificationStyles } from './components/styles';

export type NotificationType = 'friend_request' | 'comment' | 'mention' | 'like' | 'follow';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  username: string;
  message: string;
  time: string;
  avatarUrl?: any;
  isRead: boolean;
}

const NotificationsScreen = ({ navigation }: any) => {
  const { signOut } = useAuth();
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [optionsModalVisible, setOptionsModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'friend_requests'>('all');
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Mock data - Replace with API call
  const fetchNotifications = async () => {
    try {
      setError(null);
      await new Promise<void>((resolve) => {
        setTimeout(() => resolve(), 1000);
      });

      const mockData: Notification[] = [
        {
          id: '1',
          type: 'friend_request',
          title: 'New Friend Request',
          username: 'Michael@12',
          message: 'has sent you a friend request.',
          time: '1h',
          isRead: false,
        },
        {
          id: '2',
          type: 'comment',
          title: 'New Comment on Your Pull',
          username: 'Emilyjackson',
          message: 'commented on your Pull: "Loved your idea! Can you explain more?"',
          time: '3h',
          isRead: false,
        },
        {
          id: '3',
          type: 'friend_request',
          title: 'New Friend Request',
          username: 'Nikkijackson',
          message: 'has sent you a friend request.',
          time: '1h',
          isRead: false,
        },
        {
          id: '4',
          type: 'mention',
          title: 'You Were Mentioned',
          username: 'Emilyjackson',
          message: 'mentioned you in a comment: "@You, check this out!"',
          time: '3h',
          isRead: false,
        },
      ];

      setNotifications(mockData);
    } catch (err: any) {
      setError(err.message || 'Failed to load notifications');
      showCustomAlertMessage('Error', 'Failed to load notifications', 'danger');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  React.useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMenuPress = () => {
    setSidebarVisible(true);
  };

  const handleCloseSidebar = () => {
    setSidebarVisible(false);
  };

  const handleLogout = async () => {
    try {
      setSidebarVisible(false);
      await signOut();
      showCustomAlertMessage('Success', 'Logged out successfully', 'success');
    } catch (error: any) {
      showCustomAlertMessage('Error', error.message || 'Failed to logout', 'danger');
    }
  };

  const handleSearchPress = () => {
    console.log('Search pressed');
    // navigation.navigate('Search');
  };

  const handleMenuDotPress = () => {
    setOptionsModalVisible(true);
  };

  const handleCloseOptionsModal = () => {
    setOptionsModalVisible(false);
  };

  const handleMarkAllAsRead = () => {
    setOptionsModalVisible(false);
    console.log('Mark all as read');
    // API call to mark all notifications as read
    const updatedNotifications = notifications.map(n => ({ ...n, isRead: true }));
    setNotifications(updatedNotifications);
    showCustomAlertMessage('Success', 'All notifications marked as read', 'success');
  };

  const handleShowUnread = () => {
    setOptionsModalVisible(false);
    console.log('Show unread notifications');
    // Filter to show only unread notifications
    // You can add a filter state and toggle it
    showCustomAlertMessage('Info', 'Showing unread notifications', 'info');
  };

  const handleClearAll = () => {
    setOptionsModalVisible(false);
    console.log('Clear all notifications');
    // API call to clear all notifications
    setNotifications([]);
    showCustomAlertMessage('Success', 'All notifications cleared', 'success');
  };

  const handleNotificationSettings = () => {
    setOptionsModalVisible(false);
    console.log('Navigate to notification settings');
    navigation.navigate('NotificationSettings');
  };

  const handleTabChange = (tab: 'all' | 'friend_requests') => {
    setActiveTab(tab);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchNotifications();
  };

  const handleRetry = () => {
    setIsLoading(true);
    setError(null);
    fetchNotifications();
  };

  const handleAcceptFriendRequest = (notificationId: string) => {
    console.log('Accept friend request:', notificationId);
    // API call to accept friend request
  };

  const handleRejectFriendRequest = (notificationId: string) => {
    console.log('Reject friend request:', notificationId);
    // API call to reject friend request
  };

  const handleNotificationPress = (notification: Notification) => {
    console.log('Notification pressed:', notification);
    // Navigate to relevant screen based on type
  };

  // Filter notifications based on active tab
  const getFilteredNotifications = () => {
    if (activeTab === 'friend_requests') {
      return notifications.filter(n => n.type === 'friend_request');
    }
    return notifications;
  };

  // Render Functions
  const renderNotificationItem = ({ item }: { item: Notification }) => {
    const isFriendRequest = item.type === 'friend_request';

    return (
      <TouchableOpacity
        style={[styles.notificationCard]}
        onPress={() => handleNotificationPress(item)}
        activeOpacity={0.8}
      >
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {item.username.charAt(0).toUpperCase()}
            </Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.notificationContent}>
          <View style={styles.notificationHeader}>
            <Text style={styles.notificationTitle}>{item.title}</Text>
            <Text style={styles.notificationTime}>{item.time}</Text>
          </View>

          <Text style={styles.notificationMessage}>
            <Text style={styles.username}>{item.username}</Text> {item.message}
          </Text>

          {/* Action Buttons for Friend Requests */}
          {isFriendRequest && (
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={[styles.actionButton, styles.acceptButton]}
                onPress={() => handleAcceptFriendRequest(item.id)}
              >
                <Text style={styles.acceptButtonText}>Accept</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, styles.rejectButton]}
                onPress={() => handleRejectFriendRequest(item.id)}
              >
                <Text style={styles.rejectButtonText}>Reject</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const renderListEmpty = () => {
    if (isLoading) {
      return (
        <View style={styles.emptyContainer}>
          <ActivityIndicator size="large" color="#84CC16" />
          <Text style={styles.emptyText}>Loading notifications...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorTitle}>Oops! Something went wrong</Text>
          <Text style={styles.errorMessage}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🔔</Text>
        <Text style={styles.emptyTitle}>No Notifications</Text>
        <Text style={styles.emptyMessage}>
          {activeTab === 'friend_requests'
            ? 'No friend requests at the moment'
            : 'You\'re all caught up!'}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        locations={[0, 0.5, 1]}
        style={styles.gradient}
      >
        <View style={styles.safeArea}>
          <NotificationsView
            activeTab={activeTab}
            notifications={getFilteredNotifications()}
            isLoading={isLoading}
            isRefreshing={isRefreshing}
            error={error}
            onMenuPress={handleMenuPress}
            onSearchPress={handleSearchPress}
            onMenuDotPress={handleMenuDotPress}
            onTabChange={handleTabChange}
            onRefresh={handleRefresh}
            renderNotificationItem={renderNotificationItem}
            renderListEmpty={renderListEmpty}
          />
        </View>
      </LinearGradient>

      {/* Sidebar */}
      <Sidebar
        visible={sidebarVisible}
        onClose={handleCloseSidebar}
        onLogout={handleLogout}
        currentTab="Notifications"
      />

      {/* Notification Options Modal */}
      <NotificationOptionsModal
        visible={optionsModalVisible}
        onClose={handleCloseOptionsModal}
        onMarkAllAsRead={handleMarkAllAsRead}
        onShowUnread={handleShowUnread}
        onClearAll={handleClearAll}
        onNotificationSettings={handleNotificationSettings}
      />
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
  // Re-export styles from notificationStyles for render functions
  ...notificationStyles,
});

export default NotificationsScreen;
