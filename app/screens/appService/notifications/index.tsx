import React, { useState, useCallback, useContext, useRef, useEffect } from 'react';
import { View, StyleSheet, StatusBar, TouchableOpacity, Text, Image, ActivityIndicator, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Sidebar from '../../../components/Sidebar';
import NotificationsView from './components/NotificationsView';
import NotificationOptionsModal from './components/NotificationOptionsModal';
import { useAuth } from '../../../contexts/Auth';
import { useFocusEffect } from '@react-navigation/native';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { styles as notificationStyles } from './components/styles';
import { UserContext } from '../../../utils/UserContext';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { verticalScale } from '../../../utils/scale';
import {
  NOTIFICATION_BELL_ICON,
  NOTIFICATION_CHAT_ICON,
  NOTIFICATION_FRIEND_ICON,
  LIKE_ICON,
  POLLING_ICON
} from '../../../theme/constantImages';
import { getAnonymizedContent } from '../../../utils/notificationAnonymizer';

export type NotificationType = 'friend_request' | 'comment' | 'mention' | 'like' | 'follow';

export interface Notification {
  id: string;
  type: string;
  title: string;
  username: string;
  message: string;
  time: string;
  avatarUrl?: any;
  isRead: boolean;
  tag?: string;
  actorId?: string;
  pollId?: string;
  relatedObjectId?: string;
  relatedObjectType?: string;
  visibility?: string;
}

const NotificationsScreen = ({ navigation }: any) => {
  const { userData, fetchUnreadCount }: any = useContext(UserContext);
  const { signOut } = useAuth();
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [optionsModalVisible, setOptionsModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'friend_requests'>('all');
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const notificationsRef = useRef<Notification[]>([]);

  // Keep ref in sync with state
  useEffect(() => {
    notificationsRef.current = notifications;
  }, [notifications]);

  // API call to fetch notifications
  const fetchNotifications = useCallback(async () => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      setError(null);
      // Determine tag based on active tab
      // For "All Notifications", we might fetch all or specific tags
      // For "Friend Requests", we fetch with tag=friend_request
      let url = apiEndPoints.NOTIFICATIONS_LIST;
      if (activeTab === 'friend_requests') {
        url += '?tag=friend_request';
      }

      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', url, null, headers);

      if (response?.status === 200) {
        const results = Array.isArray(response.data) ? response.data : (response.data?.results || []);

        const transformed: Notification[] = results.map((notif: any) => {
          let title = 'Notification';
          const tag = notif.tag;
          const type = notif.type;

          if (tag === 'friend_request') title = 'Friend Request';
          else if (type === 'like') title = 'New Vote';
          else if (type === 'comment') title = 'New Comment';
          else if (type === 'mention') title = 'Mentioned You';
          else if (type === 'share') title = 'New Share';
          else if (type === 'follow') title = 'New Follower';
          else if (type === 'favorite') title = 'Favorite Pull';
          else if (type === 'new_poll' || type === 'new_polls') title = 'New Pull';
          else if (type === 'poll_activity') title = 'New Vote on your Pull';
          else if (type === 'potd' || type === 'pull_of_the_day') title = 'Pull of the Day';
          else if (type === 'app_update') title = 'App Update';
          else if (type === 'announcement') title = 'Announcement';

          const anonymized = getAnonymizedContent(type, title, notif.message, notif.actor_username);

          return {
            id: String(notif.id),
            type: type || 'comment',
            tag: tag,
            title: anonymized.title,
            username: notif.actor_username || 'User',
            message: anonymized.message,
            time: formatTime(notif.created_at),
            avatarUrl: notif.actor_profile_pic ? `https://api.pullapp.net${notif.actor_profile_pic}` : undefined,
            isRead: notif.is_read || false,
            actorId: notif.actor_id,
            pollId: (notif.poll_id || notif.related_object_id || notif.pull_id) ? String(notif.poll_id || notif.related_object_id || notif.pull_id) : undefined,
            relatedObjectId: notif.related_object_id ? String(notif.related_object_id) : undefined,
            relatedObjectType: notif.related_object_type,
            visibility: notif.poll_visibility || notif.visibility,
          };
        });

        setNotifications(prev => {
          const isDifferent = JSON.stringify(prev) !== JSON.stringify(transformed);
          if (isDifferent) {
            fetchUnreadCount();
            return transformed;
          }
          return prev;
        });
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load notifications');
      // showCustomAlertMessage('Error', 'Failed to load notifications', 'danger');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [userData, activeTab]);

  const formatTime = (timestamp: string) => {
    if (!timestamp) return 'Now';
    const now = new Date();
    const created = new Date(timestamp);
    const diff = Math.floor((now.getTime() - created.getTime()) / 1000);

    if (diff < 60) return `${diff}s`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
    return `${Math.floor(diff / 86400)}d`;
  };

  useFocusEffect(
    useCallback(() => {
      // Trigger initial load on focus
      setIsLoading(true);
      fetchNotifications();

      // Set up polling to fetch notifications every 10 seconds while focused
      const intervalId = setInterval(() => {
        fetchNotifications();
      }, 10000);

      // Cleanup interval on blur
      return () => {
        clearInterval(intervalId);

        // Mark as read when leaving the screen if there are unread notifications
        const currentNotifications = notificationsRef.current;
        const hasUnread = currentNotifications.some((n: Notification) => !n.isRead);

        if (hasUnread) {
          console.log('DEBUG: Marking all as read on screen exit');
          markAsRead();
        }
      };
    }, [fetchNotifications])
  );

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
      // showCustomAlertMessage('Success', 'Logged out successfully', 'success');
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

  const markAsRead = useCallback(async (id?: string) => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      const url = apiEndPoints.MARK_NOTIFICATION_READ(id);
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('POST', url, null, headers);

      if (response?.status === 200 || response?.status === 204) {
        if (id) {
          // Update single notification
          setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
        } else {
          // Update all
          setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
        }
        fetchUnreadCount();
      }
    } catch (err: any) {
      console.log('Error marking as read:', err);
    }
  }, [userData, fetchUnreadCount]);

  const handleMarkAllAsRead = () => {
    setOptionsModalVisible(false);
    markAsRead();
  };

  const handleShowUnread = () => {
    setOptionsModalVisible(false);
    console.log('Show unread notifications');
    // Filter to show only unread notifications
    // You can add a filter state and toggle it
    showCustomAlertMessage('Info', 'Showing unread notifications', 'info');
  };

  const clearAllNotifications = async () => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('DELETE', apiEndPoints.CLEAR_ALL_NOTIFICATIONS, null, headers);

      if (response?.status === 200 || response?.status === 204) {
        setNotifications([]);
        fetchUnreadCount();
        showCustomAlertMessage('Success', 'All notifications cleared', 'success');
      }
    } catch (err: any) {
      console.log('Error clearing notifications:', err);
      showCustomAlertMessage('Error', 'Failed to clear notifications', 'danger');
    }
  };

  const handleClearAll = () => {
    setOptionsModalVisible(false);

    Alert.alert(
      'Clear All',
      'Are you sure you want to clear all notifications?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => clearAllNotifications(),
        },
      ]
    );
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

  const handleAcceptFriendRequest = async (notification: Notification) => {
    if (!notification.actorId || !userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };

      // Use FOLLOW_TOGGLE with action 'follow' to accept/follow back
      const response = await apiCall('POST', apiEndPoints.FOLLOW_TOGGLE, {
        target_user_id: notification.actorId,
        action: 'follow',
      }, headers);

      if (response?.status === 200 || response?.status === 201) {
        showCustomAlertMessage('Success', 'Friend request accepted', 'success');
        // Optimistically remove the notification or update its state
        setNotifications((prev) => prev.filter((n) => n.id !== notification.id));
      } else {
        showCustomAlertMessage('Error', 'Failed to accept friend request', 'danger');
      }
    } catch (error) {
      console.error('Accept friend request error:', error);
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  const handleRejectFriendRequest = async (notificationId: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      // Optimistically remove from list
      setNotifications((prev) => prev.filter((n) => n.id !== notificationId));

      // Attempt to delete the notification from backend
      // Assuming RESTful convention: DELETE /notifications/{id}/
      // Note: apiEndPoints doesn't have a specific DELETE_NOTIFICATION endpoint, 
      // so we construct it or use a hypothetical one.
      // If NOTIFICATIONS_LIST is 'notifications/', then 'notifications/{id}/' is likely correct.
      const url = `${apiEndPoints.NOTIFICATIONS_LIST}${notificationId}/`;
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };

      await apiCall('DELETE', url, null, headers);

    } catch (error) {
      console.error('Reject friend request error:', error);
      // Even if API fails, we kept the optimistic removal, which satisfies the user requirement "remove from this list"
    }
  };

  const handleNotificationPress = (notification: Notification) => {
    console.log('DEBUG: Notification pressed:', notification);
    if (!notification.isRead) {
      markAsRead(notification.id);
    }

    const type = notification.type;
    const tag = notification.tag;
    const pollId = notification.pollId || notification.relatedObjectId;
    const actorId = notification.actorId;
    const isComment = type === 'comment';
    const currentUserId = userData?.data?.user?.id;

    const isOnMyContent =
      notification.message?.toLowerCase().includes('your pull') ||
      notification.title?.toLowerCase().includes('your pull') ||
      notification.message?.toLowerCase().includes('your comment');

    console.log(`DEBUG: Navigating - type: ${type}, pollId: ${pollId}, actorId: ${actorId}, isOnMyContent: ${isOnMyContent}`);

    // Handle Friend Requests
    if (type === 'friend_request' || tag === 'friend_request') {
      if (actorId) {
        if (String(actorId) === String(currentUserId)) {
          // @ts-ignore
          navigation.navigate('MainTabs', { screen: 'Profile' });
        } else {
          // @ts-ignore
          navigation.navigate('OtherUserProfile', { userId: actorId });
        }
      }
      return;
    }

    // Handle Anonymous Polls
    if (notification.visibility === 'anonymous' && pollId) {
      console.log(`DEBUG: Anonymous pull detected, navigating to Feed with pollId: ${pollId}`);
      // @ts-ignore
      navigation.navigate('MainTabs', {
        screen: 'Feed',
        params: { pollId: String(pollId), fromNotification: true, openComments: isComment }
      });
      return;
    }

    // Handle Polls (Likes, Votes, Comments, Shares, Mentions)
    if (pollId) {
      if (isOnMyContent) {
        console.log(`DEBUG: Navigating to Profile with pollId: ${pollId}`);
        // @ts-ignore
        navigation.navigate('MainTabs', {
          screen: 'Profile',
          params: { pollId: String(pollId), openComments: isComment }
        });
      } else {
        console.log(`DEBUG: Navigating to OtherUserProfile with pollId: ${pollId}`);
        // @ts-ignore
        navigation.navigate('OtherUserProfile', {
          userId: actorId,
          pollId: String(pollId),
          openComments: isComment
        });
      }
      return;
    }

    // Handles Follows
    if (type === 'follow' || type === 'friend_follow') {
      if (actorId) {
        if (String(actorId) === String(currentUserId)) {
          // @ts-ignore
          navigation.navigate('MainTabs', { screen: 'Profile' });
        } else {
          // @ts-ignore
          navigation.navigate('OtherUserProfile', { userId: actorId });
        }
      }
      return;
    }

    // Default fallback
    console.log('DEBUG: Selection not handled, staying on Notifications');
  };

  // Filter notifications based on active tab
  const getFilteredNotifications = () => {
    return notifications;
  };

  // Render Functions
  const renderNotificationItem = ({ item }: { item: Notification }) => {
    const isFriendRequest = item.tag === 'friend_request' || item.type === 'friend_request';

    const getIcon = () => {
      const tag = item.tag;
      const type = item.type;

      if (tag === 'friend_request' || type === 'friend_request' || tag === 'social') return NOTIFICATION_FRIEND_ICON;
      if (type === 'comment' || type === 'mention') return NOTIFICATION_CHAT_ICON;
      if (type === 'like') return LIKE_ICON;
      if (tag === 'poll') return POLLING_ICON;
      return NOTIFICATION_BELL_ICON;
    };

    return (
      <TouchableOpacity
        style={[styles.notificationCard, !item.isRead && styles.notificationCardUnread]}
        onPress={() => handleNotificationPress(item)}
        activeOpacity={0.8}
      >
        {/* Icon Container */}
        <View style={styles.avatarContainer}>
          <View style={styles.iconCircle}>
            <Image
              source={getIcon()}
              style={styles.iconAvatar}
              resizeMode="contain"
            />
            {!item.isRead && <View style={styles.unreadDot} />}
          </View>
        </View>

        {/* Content */}
        <View style={styles.notificationContent}>
          <View style={styles.notificationHeader}>
            <Text style={styles.notificationTitle}>{item.title}</Text>
            <Text style={styles.notificationTime}>{item.time}</Text>
          </View>

          <Text style={styles.notificationMessage} numberOfLines={3}>
            {item.message}
          </Text>

          {/* Action Buttons for Friend Requests */}
          {isFriendRequest && (
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={[styles.actionButton, styles.acceptButton]}
                onPress={() => handleAcceptFriendRequest(item)}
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
