import React, { useState, useCallback } from 'react';
import { apiCall } from './httpClient';
import apiEndPoints from './apiEndPoints';

export const UserContext = React.createContext<any>({
  userData: null,
  setUserData: () => { },
  isLoading: false,
  setIsLoading: () => { },
  unreadNotificationsCount: 0,
  unreadMessagesCount: 0,
  setUnreadNotificationsCount: () => { },
  setUnreadMessagesCount: () => { },
  fetchUnreadCount: () => { },
});

export const UserProvider = (props: any) => {
  const [userData, setUserData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(0);
  const [unreadMessagesCount, setUnreadMessagesCount] = useState(0);

  const fetchUnreadCount = useCallback(async () => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };

      // Fetch server "red alert" counts for the tab badges
      try {
        const meRes = await apiCall('GET', apiEndPoints.USER_ME_IS, null, headers);
        const meData = meRes?.data;
        if (meRes?.status === 200 && meData) {
          const notifRed = Number(meData?.notification_red_alert_count ?? meData?.notificationRedAlertCount ?? 0);
          const msgRed = Number(meData?.message_red_alert_count ?? meData?.messageRedAlertCount ?? 0);

          setUnreadNotificationsCount(Number.isFinite(notifRed) ? notifRed : 0);
          setUnreadMessagesCount(Number.isFinite(msgRed) ? msgRed : 0);
          return;
        }
      } catch (err) {
        // If /users/me/is fails, fall back to the existing unread-count logic below.
      }

      let notifCount = 0;
      let msgCount = 0;

      // Fallback: compute unread counts from existing endpoints
      const [notifRes, directRes, groupsRes] = await Promise.allSettled([
        apiCall('GET', apiEndPoints.NOTIFICATIONS_LIST, null, headers),
        apiCall('GET', apiEndPoints.DIRECT_CHATS_LIST, null, headers),
        apiCall('GET', apiEndPoints.GROUPS_LIST, null, headers),
      ]);

      // Notifications
      if (notifRes.status === 'fulfilled' && notifRes.value?.status === 200) {
        const notifications = notifRes.value.data?.results || (Array.isArray(notifRes.value.data) ? notifRes.value.data : []);
        notifCount = notifications.filter((n: any) => !n.is_read).length;
      }

      // Direct Chats – count conversations with any unread, not total messages
      if (directRes.status === 'fulfilled' && directRes.value?.status === 200) {
        const direct = directRes.value.data?.results || (Array.isArray(directRes.value.data) ? directRes.value.data : []);
        msgCount += direct.filter((chat: any) => (chat.unread_count || 0) > 0).length;
      }

      // Group Chats – same: number of group chats with unread
      if (groupsRes.status === 'fulfilled' && groupsRes.value?.status === 200) {
        const groups = groupsRes.value.data?.results || (Array.isArray(groupsRes.value.data) ? groupsRes.value.data : []);
        msgCount += groups.filter((chat: any) => (chat.unread_count || 0) > 0).length;
      }

      setUnreadNotificationsCount(notifCount);
      setUnreadMessagesCount(msgCount);
    } catch (error) {
      console.error('Fetch unread count error:', error);
    }
  }, [userData]);

  const configData = React.useMemo(() => ({
    userData,
    setUserData,
    isLoading,
    setIsLoading,
    unreadNotificationsCount,
    unreadMessagesCount,
    setUnreadNotificationsCount,
    setUnreadMessagesCount,
    fetchUnreadCount,
  }), [userData, isLoading, unreadNotificationsCount, unreadMessagesCount, fetchUnreadCount]);

  return <UserContext.Provider value={configData}>{props.children}</UserContext.Provider>;
};
