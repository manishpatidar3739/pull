import React, { useState, useCallback, useEffect, useContext } from 'react';
import { View, StyleSheet, StatusBar, DeviceEventEmitter } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import OtherUserProfileView from './components/OtherUserProfileView';
import UserProfileActionsModal from './components/UserProfileActionsModal';
import FilterModal from '../../../components/FilterModal';
import ReportPollModal from '../../../components/ReportPollModal';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { UserContext } from '../../../utils/UserContext';
import { getDateRangeParams, formatRelativeTimestamp } from '../../../utils/dateHelpers';
import SharePollModal from '../feed/components/SharePollModal';

interface PullItem {
  id: string;
  timestamp: string;
  question: string;
  votes: number;
  comments: number;
  category: string;
  isLiked: boolean;
  options?: any[];
  creatorId?: string;
  friendName?: string;
  friendAvatar?: string;
  totalVotes?: number;
  hasVoted?: boolean;
  selectedOptionId?: string;
  likes?: number;
  shares?: number;
  isAnonymous?: boolean;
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
  isFollowing: boolean;
  followsYou: boolean;
  isBlocked: boolean;
  profilePic?: string;
  bio?: string;
}

// Format timestamp helper function


const OtherUserProfileScreen = ({ navigation, route }: any) => {
  const { userData }: any = useContext(UserContext);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [pullsSearchQuery, setPullsSearchQuery] = useState('');
  const [userActionsModalVisible, setUserActionsModalVisible] = useState(false);
  const [reportModalVisible, setReportModalVisible] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [activeFilterTab, setActiveFilterTab] = useState<'sort' | 'dateRange' | 'categories'>('categories');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSort, setSelectedSort] = useState<string>('');
  const [selectedDateRange, setSelectedDateRange] = useState<string>('');
  const [filterOptions, setFilterOptions] = useState<any>(null);
  const [shareModalVisible, setShareModalVisible] = useState(false);

  // Get user data from route params
  const userId = route?.params?.userId;

  const [userProfile, setUserProfile] = useState<UserProfile>({
    username: route?.params?.userName || '',
    fullName: route?.params?.userName || '',
    avatar: (route?.params?.userName || '')
      .split(' ')
      .filter((p: string) => p.length > 0)
      .slice(0, 2)
      .map((p: string) => p[0]?.toUpperCase())
      .join('') || '',
    isFollowing: false,
    followsYou: false,
    isBlocked: false,
    bio: '',
  });

  const [userStats, setUserStats] = useState<UserStats>({
    pullsCreated: 0,
    followers: '0',
    votesReceived: '0',
  });

  const [userPulls, setUserPulls] = useState<PullItem[]>([]);
  const [nextPageUrl, setNextPageUrl] = useState<string | null>(null);
  const [isNextPageLoading, setIsNextPageLoading] = useState(false);
  // Prevent repeated deep-link fetches for the same pollId.
  const deepLinkFetchedPollIdRef = React.useRef<string | null>(null);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleMenuPress = useCallback(() => {
    setUserActionsModalVisible(true);
  }, []);

  const handleCloseUserActionsModal = useCallback(() => {
    setUserActionsModalVisible(false);
  }, []);

  const handleShareProfile = useCallback(() => {
    setShareModalVisible(true);
  }, []);

  const handleCloseShareModal = useCallback(() => {
    setShareModalVisible(false);
  }, []);

  const handleBlockUser = useCallback(async () => {
    if (!userData?.data?.tokens?.access || !userId) return;

    try {
      const headers = {
        Authorization: `Bearer ${userData?.data?.tokens?.access}`,
      };

      const method = userProfile.isBlocked ? 'DELETE' : 'POST';
      const endpoint = userProfile.isBlocked
        ? (apiEndPoints as any).USER_UNBLOCK(userId)
        : (apiEndPoints as any).USER_BLOCK(userId);

      const response = await apiCall(method, endpoint, null, headers);

      if (response?.status === 200 || response?.status === 201 || response?.status === 204) {
        setUserProfile((prev) => ({
          ...prev,
          isBlocked: !prev.isBlocked,
        }));
        showCustomAlertMessage(
          'Success',
          userProfile.isBlocked ? 'User unblocked successfully' : 'User blocked successfully',
          'success'
        );
      } else {
        showCustomAlertMessage('Error', 'Failed to update block status', 'danger');
      }
    } catch (error: any) {
      console.error('Block/Unblock error:', error);
      showCustomAlertMessage('Error', error.message || 'An error occurred', 'danger');
    }
  }, [userData, userId, userProfile.isBlocked]);

  const handleReportUser = useCallback(() => {
    setUserActionsModalVisible(false);
    setReportModalVisible(true);
  }, []);

  const handleReportSubmit = useCallback(async (selectedCategories: string) => {
    if (!userData?.data?.tokens?.access || !userId) return;

    try {
      setIsLoading(true);
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };

      const reasonMap: Record<string, string> = {
        'Spam': 'spam',
        'Sexual content': 'sexual_content',
        'Profanity': 'profanity',
        'Harassment': 'harassment',
        'Other': 'other',
      };

      const selectedReason = selectedCategories.split(': ')[0].split(', ')[0];
      const apiReason = reasonMap[selectedReason] || 'other';

      const payload = {
        reported_user_id: userId,
        category: apiReason,
        detail: selectedCategories
      };

      const response = await apiCall('POST', apiEndPoints.REPORT_USER, payload, headers);

      if (response?.status === 200 || response?.status === 201) {
        showCustomAlertMessage('Success', 'User reported successfully', 'success');
      } else {
        showCustomAlertMessage('Error', response?.data?.message || 'Failed to report user', 'danger');
      }
    } catch (error: any) {
      console.error('Report user error:', error);
      showCustomAlertMessage('Error', error.message || 'An error occurred', 'danger');
    } finally {
      setIsLoading(false);
      setReportModalVisible(false);
    }
  }, [userData, userId]);

  const handleCloseReportModal = useCallback(() => {
    setReportModalVisible(false);
  }, []);

  const handleFollow = useCallback(async () => {
    if (!userData?.data?.tokens?.access || !userId) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const action = userProfile.isFollowing ? 'unfollow' : 'follow';
      const response = await apiCall('POST', (apiEndPoints as any).FOLLOW_TOGGLE, {
        target_user_id: userId,
        action: action
      }, headers);

      if (response?.status === 200 || response?.status === 201) {
        setUserProfile((prev) => ({
          ...prev,
          isFollowing: !prev.isFollowing,
        }));
        setUserStats((prev) => ({
          ...prev,
          followers: String(Math.max(0, parseInt(prev.followers || '0') + (userProfile.isFollowing ? -1 : 1))),
        }));
      }
    } catch (error) {
      console.error('Follow toggle error:', error);
    }
  }, [userData, userId, userProfile.isFollowing]);

  const handleMessage = useCallback(async () => {
    if (!userProfile || !userId || !userData?.data?.tokens?.access) return;

    try {
      setIsLoading(true);
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };

      // CREATE MESSAGE ROOM : API : PUT {{server_url}}/chat/direct/<target_user_id>/create
      const response = await apiCall(
        'PUT',
        apiEndPoints.DIRECT_CHAT_CREATE(userId),
        { target_user_id: userId },
        headers
      );

      if (response?.status === 200 || response?.status === 201) {
        // Handle potentially nested data in response body
        const chatRoom = response.data?.data || response.data;
        console.log('Chat room created FULL body:', JSON.stringify(response.data, null, 2));

        const extractedRoomId = chatRoom.id || chatRoom.room_id || chatRoom.room?.id;
        console.log('Extracted Room ID:', extractedRoomId);

        // @ts-ignore
        navigation.navigate('Chat', {
          contactName: userProfile.username || userProfile.fullName,
          contactStatus: userProfile.bio || '',
          roomId: extractedRoomId, // Pass the chat room ID
          contactId: userId, // Pass the target user ID for profile fetching
          contactAvatar: userProfile.profilePic,
          isGroupChat: false,
          type: 'direct',
        });
      } else {
        console.error('Failed to create chat room. Status:', response?.status, 'Data:', response?.data);
        showCustomAlertMessage('Error', 'Failed to create chat room', 'danger');
      }
    } catch (error: any) {
      console.error('Create chat room error:', error);
      console.error('Error response:', error?.response?.data);
      showCustomAlertMessage('Error', 'An error occurred while starting chat', 'danger');
    } finally {
      setIsLoading(false);
    }
  }, [navigation, userProfile, userId, userData]);

  const handleFollowersPress = useCallback(() => {
    // @ts-ignore
    navigation.navigate('Followers', {
      userId: userId,
      type: 'followers'
    });
  }, [navigation, userId]);

  const handleFilterPress = useCallback(() => {
    setFilterModalVisible(true);
  }, []);

  const handleCloseFilter = useCallback(() => {
    setFilterModalVisible(false);
  }, []);

  const handleClearAll = useCallback(() => {
    setSelectedCategories([]);
    setSelectedSort('');
    setSelectedDateRange('');
  }, []);

  const handleCategoryToggle = useCallback((categoryId: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryId)) {
        return prev.filter((c) => c !== categoryId);
      } else {
        return [...prev, categoryId];
      }
    });
  }, []);



  const handleSortSelect = useCallback((sortId: string) => {
    setSelectedSort(sortId);
  }, []);

  const handleDateRangeSelect = useCallback((rangeId: string) => {
    setSelectedDateRange(rangeId);
  }, []);

  const handleRefresh = useCallback(async (showInitialLoader = false, search = pullsSearchQuery) => {
    if (showInitialLoader) {
      setIsLoading(true);
    } else {
      setIsRefreshing(true);
    }

    // Fetch filter options
    const fetchFilters = async () => {
      if (!userData?.data?.tokens?.access) return;
      try {
        const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
        const response = await apiCall('GET', apiEndPoints.POLL_FILTERS, null, headers);
        if (response?.status === 200) {
          setFilterOptions(response.data);
        }
      } catch (error) {
        console.error('Fetch filter options error:', error);
      }
    };

    fetchFilters();

    try {
      if (!userData?.data?.tokens?.access || !userId) {
        setIsLoading(false);
        setIsRefreshing(false);
        return;
      }

      const headers = {
        Authorization: `Bearer ${userData?.data?.tokens?.access}`,
      };

      let endpoint = (apiEndPoints as any).OTHER_USER_PROFILE(userId);

      // Append query parameters
      const params: string[] = [];
      if (selectedCategories.length > 0) {
        params.push(`categories=${selectedCategories.join(',')}`);
      }
      if (selectedSort) {
        params.push(`sort=${selectedSort}`);
      }
      if (selectedDateRange) {
        const { start_date, end_date } = getDateRangeParams(selectedDateRange);
        if (start_date) params.push(`start_date=${start_date}`);
      }
      if (search) {
        params.push(`search=${encodeURIComponent(search)}`);
      }

      if (params.length > 0) {
        endpoint += `?${params.join('&')}`;
      }

      const response = await apiCall('GET', endpoint, null, headers);

      if (response?.status === 200) {
        const data = response.data;
        const profile = data.profile;
        const pollsData = data.polls || {};
        const polls = pollsData.results || data.polls || [];
        setNextPageUrl(pollsData.next || null);

        // Update profile
        const username = profile?.username || '';
        const firstName = profile?.first_name || '';
        const lastName = profile?.last_name || '';
        const fullName = profile?.full_name || (firstName ? `${firstName} ${lastName}` : '') || profile?.display_name || username;

        const displayPrimary = fullName;
        const displaySecondary = username;

        const initials =
          (fullName || '')
            .split(' ')
            .filter((p: string) => p.length > 0)
            .slice(0, 2)
            .map((p: string) => p[0]?.toUpperCase())
            .join('') || 'U';

        // Check both profile and nested profile object for profile_pic
        const profilePicPath = profile?.profile?.profile_pic || profile?.profile_pic;
        const profilePic = profilePicPath ? `https://api.pullapp.net${profilePicPath}` : undefined;

        setUserProfile({
          username: displayPrimary, // Big text
          fullName: displaySecondary, // Grey text
          avatar: initials,
          profilePic: profilePic,
          bio: profile?.profile?.bio || profile?.bio || '',
          isFollowing: profile?.i_follow || profile?.is_following || false,
          followsYou: profile?.they_follow || false,
          isBlocked: profile?.is_blocked || false,
        });

        // Update stats
        const totalVotes = polls.reduce((acc: number, poll: any) => acc + (poll.total_votes || 0), 0);
        setUserStats({
          pullsCreated: profile?.profile?.total_polls_created || profile?.total_polls_created || profile?.stats?.pulls_count || profile?.stats?.pulls_created || polls.length || 0,
          followers: String(profile?.connections_count || profile?.stats?.connections_count || profile?.stats?.followers_count || 0),
          votesReceived: String(profile?.profile?.total_votes_received || profile?.total_votes_received || profile?.stats?.votes_received_count || profile?.stats?.votes_received || totalVotes),
        });

        // Update polls
        const transformedPolls: PullItem[] = polls.map((poll: any) => ({
          id: String(poll.id),
          timestamp: formatRelativeTimestamp(poll.created_at),
          question: poll.question,
          votes: poll.total_votes || 0,
          comments: poll.total_comments || poll.comments_count || 0,
          category: poll.category?.name || poll.category || 'General',
          isLiked: poll.is_liked || false,
          options: (poll.choices || []).map((c: any) => {
            const voteCount = c.votes_count || 0;
            let percentage = c.percentage;
            const currentTotalVotes = poll.total_votes || (poll.choices || []).reduce((sum: number, choice: any) => sum + (choice.votes_count || 0), 0);

            if (percentage === undefined || percentage === null || (percentage === 0 && voteCount > 0 && currentTotalVotes > 0)) {
              percentage = currentTotalVotes > 0 ? Math.round((voteCount / currentTotalVotes) * 100) : 0;
            }

            return {
              id: String(c.id),
              text: c.text,
              percentage: percentage || 0,
              voteCount: voteCount,
            };
          }),
          creatorId: poll.created_by?.id ? String(poll.created_by.id) : undefined,
          friendName: poll.created_by?.display_name ||
            (poll.created_by?.first_name ? `${poll.created_by.first_name}${poll.created_by.last_name ? ' ' + poll.created_by.last_name : ''}` : '') ||
            poll.created_by?.username || 'User',
          friendAvatar: poll.created_by?.profile_pic ? (poll.created_by.profile_pic.startsWith('http') ? poll.created_by.profile_pic : `https://api.pullapp.net${poll.created_by.profile_pic}`) : undefined,
          totalVotes: poll.total_votes || 0,
          hasVoted: poll?.is_voted || false,
          selectedOptionId: (poll?.user_vote || poll?.user_choice || poll?.voted_choice || poll?.voted_choice_id) ? String((poll?.user_vote && typeof poll?.user_vote === 'object' ? poll?.user_vote.id : poll?.user_vote) || poll?.user_choice || poll?.voted_choice || poll?.voted_choice_id) : undefined,
          likes: poll?.total_likes || 0,
          shares: poll?.total_shares || poll?.shares_count || 0,
          isAnonymous: poll.is_anonymous || poll.created_by?.is_anonymous_poll || false,
        }));
        setUserPulls(transformedPolls);
      }
    } catch (error: any) {
      console.error('Refresh error:', error);
      if (error?.status === 403) {
        showCustomAlertMessage('Profile Hidden', error.message || 'This user has blocked you or you don\'t have permission to view this profile.', 'danger');
        navigation.goBack();
      }
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [userData, userId, selectedCategories, selectedSort, selectedDateRange, pullsSearchQuery]);

  // Debounced Search Effect
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      handleRefresh(false, pullsSearchQuery);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [pullsSearchQuery]);

  const handleLoadMore = useCallback(async () => {
    if (!nextPageUrl || isNextPageLoading) return;

    try {
      setIsNextPageLoading(true);
      const accessToken = userData?.data?.tokens?.access;
      if (!accessToken) return;

      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', nextPageUrl, null, headers);

      if (response?.status === 200) {
        const data = response.data;
        const pollsData = data.polls || {};
        const polls = pollsData.results || [];
        setNextPageUrl(pollsData.next || null);

        const transformedPolls: PullItem[] = polls.map((poll: any) => ({
          id: String(poll.id),
          timestamp: formatRelativeTimestamp(poll.created_at),
          question: poll.question,
          votes: poll.total_votes || 0,
          comments: poll.total_comments || poll.comments_count || 0,
          category: poll.category?.name || poll.category || 'General',
          isLiked: poll.is_liked || false,
          options: (poll.choices || []).map((c: any) => ({
            id: String(c.id),
            text: c.text,
            percentage: c.percentage || 0,
            voteCount: c.votes_count || 0,
          })),
          creatorId: poll.created_by?.id ? String(poll.created_by.id) : undefined,
          friendName: poll.created_by?.display_name ||
            (poll.created_by?.first_name ? `${poll.created_by.first_name}${poll.created_by.last_name ? ' ' + poll.created_by.last_name : ''}` : '') ||
            poll.created_by?.username || userProfile.username || 'User',
          friendAvatar: poll.created_by?.profile_pic ? (poll.created_by.profile_pic.startsWith('http') ? poll.created_by.profile_pic : `https://api.pullapp.net${poll.created_by.profile_pic}`) : undefined,
          totalVotes: poll.total_votes || 0,
          hasVoted: poll?.is_voted || false,
          selectedOptionId: (poll?.user_vote || poll?.user_choice || poll?.voted_choice || poll?.voted_choice_id) ? String((poll?.user_vote && typeof poll?.user_vote === 'object' ? poll?.user_vote.id : poll?.user_vote) || poll?.user_choice || poll?.voted_choice || poll?.voted_choice_id) : undefined,
          likes: poll?.total_likes || 0,
          shares: poll?.total_shares || poll?.shares_count || 0,
          isAnonymous: poll.is_anonymous || poll.created_by?.is_anonymous_poll || false,
        }));

        setUserPulls((prev) => [...prev, ...transformedPolls]);
      }
    } catch (error) {
      console.error('Load more error:', error);
    } finally {
      setIsNextPageLoading(false);
    }
  }, [nextPageUrl, isNextPageLoading, userData, userProfile.username]);

  const handleApplyFilter = useCallback(() => {
    setFilterModalVisible(false);
    handleRefresh(true);
  }, [handleRefresh]);

  const handleFilterTabPress = useCallback((tab: 'sort' | 'dateRange' | 'categories') => {
    setActiveFilterTab(tab);
  }, []);

  useFocusEffect(
    useCallback(() => {
      handleRefresh(true);
    }, [handleRefresh])
  );

  useEffect(() => {
    // Listen for updates from ReelsFeed and update local state silently
    const subscription = DeviceEventEmitter.addListener('POLL_UPDATED', (payload) => {
      setUserPulls((prev) =>
        prev.map((p) => (p.id === payload.id ? { ...p, ...payload } : p))
      );
    });
    return () => subscription.remove();
  }, []);

  const handleToggleLike = useCallback(async (id: string) => {
    if (!userData?.data?.tokens?.access) return;

    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('POST', (apiEndPoints as any).POLL_LIKE(id), null, headers);

      if (response?.status === 200 || response?.status === 201) {
        setUserPulls((prevPulls) =>
          prevPulls.map((item) =>
            item.id === id
              ? {
                ...item,
                isLiked: response.data?.is_liked !== undefined ? response.data.is_liked : !item.isLiked
              }
              : item
          )
        );
      } else {
        showCustomAlertMessage('Error', 'Failed to update like status', 'danger');
      }
    } catch (error) {
      console.error('Like error:', error);
      showCustomAlertMessage('Error', 'An error occurred while updating like', 'danger');
    }
  }, [userData]);

  const handleCardPress = useCallback((item: PullItem) => {
    const index = userPulls.findIndex(p => p.id === item.id);
    // @ts-ignore
    navigation.navigate('ReelsFeed', {
      pulls: userPulls.map(p => ({
        ...p,
        friendName: p.friendName || userProfile.username || 'User',
        options: p.options || [],
        views: 0,
        shares: p.shares || 0,
        isFavorite: false,
        likes: p.likes || 0,
        hasVoted: p.hasVoted || false,
        totalVotes: p.totalVotes || 0,
        selectedOptionId: p.selectedOptionId,
        isAnonymous: p.isAnonymous,
      })),
      initialIndex: index >= 0 ? index : 0,
      title: userProfile.username || 'User Profile',
      nextPageUrl: nextPageUrl
    });
  }, [navigation, userPulls, userProfile.username, nextPageUrl]);

  const fetchDeepLinkPoll = async (targetPollId: string) => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken || !userId) return;

    try {
      const headers = { Authorization: `Bearer ${accessToken}` };
      // This endpoint should return the profile and include the requested poll even if
      // it is not part of the first paginated page of polls.
      const endpoint = `${apiEndPoints.OTHER_USER_PROFILE(userId)}?poll_id=${targetPollId}`;
      const response = await apiCall('GET', endpoint, null, headers);
      console.log("fetchDeepLinkPoll ---------  ", response)
      if (response?.status === 200) {
        const data = response.data || {};
        const profile = data.profile || {};
        const pollsData = data.polls || {};
        const polls = pollsData.results || data.polls || [];

        // Update profile (so header remains consistent).
        const username = profile?.username || '';
        const firstName = profile?.first_name || '';
        const lastName = profile?.last_name || '';
        const fullName =
          profile?.full_name ||
          (firstName ? `${firstName} ${lastName}` : '') ||
          profile?.display_name ||
          username;

        const initials =
          (fullName || '')
            .split(' ')
            .filter((p: string) => p.length > 0)
            .slice(0, 2)
            .map((p: string) => p[0]?.toUpperCase())
            .join('') || 'U';

        const profilePicPath = profile?.profile?.profile_pic || profile?.profile_pic;
        const profilePic = profilePicPath ? `https://api.pullapp.net${profilePicPath}` : undefined;

        setUserProfile({
          username: fullName || username,
          fullName: username,
          avatar: initials,
          profilePic: profilePic,
          bio: profile?.profile?.bio || profile?.bio || '',
          isFollowing: profile?.i_follow || profile?.is_following || false,
          followsYou: profile?.they_follow || false,
          isBlocked: profile?.is_blocked || false,
        });

        // Transform polls into the list format expected by ReelsFeed.
        const transformedPolls: PullItem[] = (polls || []).map((poll: any) => ({
          id: String(poll.id),
          timestamp: formatRelativeTimestamp(poll.created_at),
          question: poll.question,
          votes: poll.total_votes || 0,
          comments: poll.total_comments || poll.comments_count || 0,
          category: poll.category?.name || poll.category || 'General',
          isLiked: poll.is_liked || false,
          options: (poll.choices || []).map((c: any) => {
            const voteCount = c.votes_count || 0;
            let percentage = c.percentage;
            const currentTotalVotes =
              poll.total_votes ||
              (poll.choices || []).reduce((sum: number, choice: any) => sum + (choice.votes_count || 0), 0);

            if (percentage === undefined || percentage === null || (percentage === 0 && voteCount > 0 && currentTotalVotes > 0)) {
              percentage = currentTotalVotes > 0 ? Math.round((voteCount / currentTotalVotes) * 100) : 0;
            }

            return {
              id: String(c.id),
              text: c.text,
              percentage: percentage || 0,
              voteCount: voteCount,
            };
          }),
          creatorId: poll.created_by?.id ? String(poll.created_by.id) : undefined,
          friendName:
            poll.created_by?.display_name ||
            (poll.created_by?.first_name
              ? `${poll.created_by.first_name}${poll.created_by.last_name ? ' ' + poll.created_by.last_name : ''}`
              : '') ||
            poll.created_by?.username ||
            userProfile.username ||
            'User',
          friendAvatar: poll.created_by?.profile_pic
            ? poll.created_by.profile_pic.startsWith('http')
              ? poll.created_by.profile_pic
              : `https://api.pullapp.net${poll.created_by.profile_pic}`
            : undefined,
          totalVotes: poll.total_votes || 0,
          hasVoted: poll?.is_voted || false,
          selectedOptionId: (poll?.user_vote || poll?.user_choice || poll?.voted_choice || poll?.voted_choice_id)
            ? String(
              (poll?.user_vote && typeof poll?.user_vote === 'object' ? poll?.user_vote.id : poll?.user_vote) ||
              poll?.user_choice ||
              poll?.voted_choice ||
              poll?.voted_choice_id
            )
            : undefined,
          likes: poll?.total_likes || 0,
          shares: poll?.total_shares || poll?.shares_count || 0,
          isAnonymous: poll.is_anonymous || poll.created_by?.is_anonymous_poll || false,
        }));

        setUserPulls(transformedPolls);
        setNextPageUrl(pollsData.next || null);
      }
    } catch (error: any) {
      console.error('Deep-link poll fetch error:', error);
      if (error?.status === 403) {
        showCustomAlertMessage('Profile Hidden', error.message || 'This user has blocked you or you don\'t have permission to view this profile.', 'danger');
        navigation.goBack();
      }
    }
  };

  // Handle deep-linking from notifications
  useEffect(() => {
    const pollId = route.params?.pollId;
    if (!pollId) return;
    if (userPulls.length === 0) return;

    const index = userPulls.findIndex(p => p.id === String(pollId));
    if (index !== -1) {
      // Clear params immediately to prevent navigation loops
      navigation.setParams({ pollId: undefined });

      navigation.navigate('ReelsFeed', {
        pulls: userPulls.map(p => ({
          ...p,
          friendName: p.friendName || userProfile.username || 'User',
          options: p.options || [],
          views: 0,
          shares: p.shares || 0,
          isFavorite: false,
          likes: p.likes || 0,
          hasVoted: p.hasVoted || false,
          totalVotes: p.totalVotes || 0,
          selectedOptionId: p.selectedOptionId,
          isAnonymous: p.isAnonymous,
        })),
        initialIndex: index,
        title: userProfile.username || 'User Profile',
        nextPageUrl: nextPageUrl
      });
      return;
    }

    // If the poll isn't in the first page, fetch it by poll_id so we can navigate.
    if (deepLinkFetchedPollIdRef.current === String(pollId)) return;
    deepLinkFetchedPollIdRef.current = String(pollId);
    fetchDeepLinkPoll(String(pollId));
  }, [userPulls, route.params?.pollId, navigation, userProfile.username, nextPageUrl]);

  // Filter pulls based on search query and selected categories
  // Now using API fetched results directly
  const filteredPulls = userPulls;

  const renderShareModal = () => {
    return (
      <SharePollModal
        visible={shareModalVisible}
        shareType="profile"
        contentId={userId}
        onClose={handleCloseShareModal}
        userName={userProfile.username}
      />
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
          <OtherUserProfileView
            userId={userId}
            userProfile={userProfile}
            userStats={userStats}
            userPulls={filteredPulls}
            totalPullsCount={userPulls.length}
            isLoading={isLoading}
            isRefreshing={isRefreshing}
            onBack={handleBack}
            onMenuPress={handleMenuPress}
            onFollow={handleFollow}
            onMessage={handleMessage}
            onFilterPress={handleFilterPress}
            onFollowersPress={handleFollowersPress}
            onRefresh={handleRefresh}
            onToggleLike={handleToggleLike}
            onCardPress={handleCardPress}
            onBlockUser={handleBlockUser}
            onReportUser={handleReportUser}
            pullsSearchQuery={pullsSearchQuery}
            onPullsSearchChange={setPullsSearchQuery}
            onLoadMore={handleLoadMore}
            isNextPageLoading={isNextPageLoading}
          />
        </View>
      </LinearGradient>

      {/* User Profile Actions Modal */}
      <UserProfileActionsModal
        visible={userActionsModalVisible}
        onClose={handleCloseUserActionsModal}
        onShare={handleShareProfile}
        onBlock={handleBlockUser}
        onReport={handleReportUser}
        isBlocked={userProfile.isBlocked}
      />

      {/* Report User Modal */}
      <ReportPollModal
        visible={reportModalVisible}
        onClose={handleCloseReportModal}
        onSubmit={handleReportSubmit}
        type="user"
        userName={userProfile.username}
      />

      {/* Filter Modal */}
      <FilterModal
        visible={filterModalVisible}
        activeTab={activeFilterTab}
        selectedCategories={selectedCategories}
        selectedSort={selectedSort}
        selectedDateRange={selectedDateRange}
        filterOptions={filterOptions}
        onClose={handleCloseFilter}
        onClearAll={handleClearAll}
        onApply={handleApplyFilter}
        onTabPress={handleFilterTabPress}
        onCategoryToggle={handleCategoryToggle}
        onSortSelect={handleSortSelect}
        onDateRangeSelect={handleDateRangeSelect}
      />

      {/* Share Modal */}
      {renderShareModal()}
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

export default OtherUserProfileScreen;


