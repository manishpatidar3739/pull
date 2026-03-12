import React, { useState, useCallback, useContext, useEffect } from 'react';
import { View, StyleSheet, StatusBar, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import BlockedUsersView, { BlockedUser } from './components/BlockedUsersView';
import { useNavigation } from '@react-navigation/native';
import { styles as blockedUserStyles } from './components/styles';
import { UserContext } from '../../../utils/UserContext';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import BlurredText from '../../../components/BlurredText';
import SafetyModal from '../../../components/SafetyModal';
import ReportPollModal from '../../../components/ReportPollModal';
import GhostUserIcon from '../../../components/GhostUserIcon';

const BlockedUsersListingScreen = () => {
  console.log('--- BlockedUsersListingScreen Rendering ---');
  const navigation = useNavigation();
  const { userData }: any = useContext(UserContext);

  const [blockedUsers, setBlockedUsers] = useState<BlockedUser[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [safetyTarget, setSafetyTarget] = useState<{ userId: string, userName: string } | null>(null);
  const [reportTarget, setReportTarget] = useState<{ userId: string, userName: string } | null>(null);

  const fetchBlockedUsers = useCallback(async () => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('GET', (apiEndPoints as any).BLOCKED_USERS_LIST, null, headers);

      if (response?.status === 200) {
        const data = Array.isArray(response.data) ? response.data : (response.data?.blocked_users || []);
        const mappedUsers: BlockedUser[] = data.map((user: any) => {
          const fullName = user.full_name || `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username || 'User';
          const initials = fullName
            .split(' ')
            .filter((p: string) => p.length > 0)
            .slice(0, 2)
            .map((p: string) => p[0]?.toUpperCase())
            .join('') || 'U';

          return {
            id: String(user.id),
            name: fullName,
            username: user?.username,
            bio: user.bio || `@${user.email}`,
            profilePic: user.profile_pic ? `https://api.pullapp.net${user.profile_pic}` : undefined,
            initials: initials,
            isGhost: user.is_ghost_mode || user.is_ghost || user.profile?.is_ghost_mode || user.profile?.is_ghost || fullName.includes('Ghost User') || user.username?.includes('Ghost User') || false,
          };
        });
        setBlockedUsers(mappedUsers);
      }
    } catch (error) {
      console.error('Fetch blocked users error:', error);
    }
  }, [userData]);

  useEffect(() => {
    fetchBlockedUsers();
  }, [fetchBlockedUsers]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleUnblock = useCallback(async (userId: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('DELETE', (apiEndPoints as any).USER_UNBLOCK(userId), null, headers);

      if (response?.status === 200 || response?.status === 204 || response?.status === 201) {
        setBlockedUsers((prev) => prev.filter((user) => user.id !== userId));
        // showCustomAlertMessage('Success', 'User unblocked successfully', 'success');
      } else {
        showCustomAlertMessage('Error', 'Failed to unblock user', 'danger');
      }
    } catch (error: any) {
      console.error('Unblock error:', error);
      showCustomAlertMessage('Error', error.message || 'An error occurred', 'danger');
    }
  }, [userData]);


  const handleBlockAction = useCallback(() => {
    // If they are in this list, they are already blocked.
    // However, if the user wants to "Re-block" or just close, we handle it.
    // For now, let's just close as they are already blocked.
    setSafetyTarget(null);
    showCustomAlertMessage('Info', 'User is already blocked', 'info');
  }, [safetyTarget]);

  const handleReportAction = useCallback(() => {
    if (safetyTarget) {
      setReportTarget(safetyTarget);
      setSafetyTarget(null);
    }
  }, [safetyTarget]);

  const handleReportSubmit = useCallback(async (reason: string) => {
    if (reportTarget && userData?.data?.tokens?.access) {
      try {
        const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
        const payload = { reason, detail: `Reported from block list: ${reason}` };
        // Assuming there is a generic user report endpoint or reuse POLL_REPORT if it works for users
        // For now, consistent with CommentsModal implementation:
        const response = await apiCall('POST', (apiEndPoints as any).POLL_REPORT(reportTarget.userId), payload, headers);
        if (response?.status === 200 || response?.status === 201) {
          showCustomAlertMessage('Success', 'User reported successfully', 'success');
        }
      } catch (error) {
        console.error('Report user error:', error);
      }
      setReportTarget(null);
    }
  }, [reportTarget, userData]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchBlockedUsers();
    setRefreshing(false);
  }, [fetchBlockedUsers]);

  const renderBlockedUserItem = useCallback(({ item }: { item: BlockedUser }) => {
    return (
      <View style={blockedUserStyles.blockedUserItem}>
        <View style={blockedUserStyles.blockedUserInfo}>
          <View style={[
            blockedUserStyles.avatarContainer,
            !item.isGhost && !item.profilePic && { borderWidth: 1.5, borderColor: '#0081DF' }
          ]}>
            {item.isGhost ? (
              <GhostUserIcon size={45} variant="blue" />
            ) : item.profilePic ? (
              <Image
                source={{ uri: item.profilePic }}
                style={blockedUserStyles.avatar}
                resizeMode="cover"
              />
            ) : (
              <View style={[blockedUserStyles.avatar, { backgroundColor: '#3a4a5c', justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold' }}>{item.initials}</Text>
              </View>
            )}
          </View>
          <View style={blockedUserStyles.textContainer}>
            {item.isGhost ? (
              <>
                <BlurredText text={item.name} style={blockedUserStyles.name} />
                <BlurredText text={item.username || ''} style={blockedUserStyles.bio} />
              </>
            ) : (
              <>
                <Text style={blockedUserStyles.name}>{item.name}</Text>
                <Text style={blockedUserStyles.bio} numberOfLines={2}>{item.username}</Text>
              </>
            )}
          </View>
        </View>

        <View style={blockedUserStyles.buttonsContainer}>
          <TouchableOpacity
            style={blockedUserStyles.unblockButton}
            onPress={() => handleUnblock(item.id)}
            activeOpacity={0.7}
          >
            <Text style={blockedUserStyles.unblockButtonText}>Unblock</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }, [handleUnblock]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.safeArea}>
          <BlockedUsersView
            blockedUserCount={blockedUsers.length}
            blockedUsers={blockedUsers}
            refreshing={refreshing}
            onBack={handleBack}
            onRefresh={handleRefresh}
            renderBlockedUserItem={renderBlockedUserItem}
          />
        </View>
      </LinearGradient>

      <SafetyModal
        isVisible={!!safetyTarget}
        onClose={() => setSafetyTarget(null)}
        onBlock={handleBlockAction}
        onReport={handleReportAction}
        userName={safetyTarget?.userName}
      />

      <ReportPollModal
        visible={!!reportTarget}
        onClose={() => setReportTarget(null)}
        onSubmit={handleReportSubmit}
        type="user"
        userName={reportTarget?.userName}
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
});

export default BlockedUsersListingScreen;
