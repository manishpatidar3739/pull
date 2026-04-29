import React, { useState, useCallback, useContext, useRef, useEffect } from 'react';
import { View, StyleSheet, StatusBar, SafeAreaView, TouchableOpacity, Image, Text, DeviceEventEmitter } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import ReelsFeed from '../feed/components/ReelsFeed';
import { PollCardItem } from '../feed/components/PollCard';
import { UserContext } from '../../../utils/UserContext';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { BACK_GREY_ICON, BACK_WHITE_ICON } from '../../../theme/constantImages';
import { moderateScale, scale, verticalScale } from '../../../utils/scale';
import { trackVotedPoll } from '../../../utils/voteTracker';
import { Fonts } from '../../../theme/Fonts';
import { formatRelativeTimestamp } from '../../../utils/dateHelpers';
import MyTabBar from '../../../navigation/tabBar';

const ReelsFeedScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { userData, fetchUnreadCount }: any = useContext(UserContext);
    const userDataRef = useRef(userData);

    // @ts-ignore
    const { pulls: initialPulls = [], initialIndex = 0, title = '', autoOpenCommentsPollId, nextPageUrl: initialNextPageUrl } = route.params || {};
    const [pulls, setPulls] = useState<PollCardItem[]>(initialPulls);
    const [nextPageUrl, setNextPageUrl] = useState<string | null>(initialNextPageUrl || null);
    const [isNextPageLoading, setIsNextPageLoading] = useState(false);

    const isMyPulls = title === 'My Pulls';

    useEffect(() => {
        userDataRef.current = userData;
    }, [userData]);

    const handleBack = () => {
        navigation.goBack();
    };

    // Interaction Handlers (Adapted from FeedScreen)
    const handleOptionSelect = useCallback(async (pullId: string, optionId: string) => {
        const accessToken = userDataRef.current?.data?.tokens?.access;
        if (!accessToken) return;

        try {
            const headers = { Authorization: `Bearer ${accessToken} ` };
            const payload = { choice_id: optionId };
            const response = await apiCall('POST', (apiEndPoints as any).POLL_VOTE(pullId), payload, headers);

            if (response?.status === 200 || response?.status === 201) {
                const updatePulls = (prev: PollCardItem[]) =>
                    prev.map((pull) => {
                        if (pull.id === pullId) {
                            // Always use manual optimistic increment to handle async backend tallying
                            const fallbackTotalVotes = (pull.totalVotes || 0) + 1;
                            const recalculatedOptions = pull.options.map((opt) => {
                                const isSelected = opt.id === optionId;
                                const newVoteCount = (opt.voteCount || 0) + (isSelected ? 1 : 0);
                                return {
                                    ...opt,
                                    voteCount: newVoteCount,
                                    percentage: fallbackTotalVotes > 0 ? Math.round((newVoteCount / fallbackTotalVotes) * 100) : 0,
                                };
                            });

                            return {
                                ...pull,
                                selectedOptionId: optionId,
                                hasVoted: true,
                                options: recalculatedOptions,
                                totalVotes: fallbackTotalVotes,
                            };
                        }
                        return pull;
                    });

                setPulls(updatePulls);
                trackVotedPoll(pullId, optionId);

                // Find the updated pull to get its new state
                const updatedPull = updatePulls.find(p => p.id === pullId);
                if (updatedPull) {
                    DeviceEventEmitter.emit('POLL_UPDATED', {
                        id: pullId,
                        hasVoted: true,
                        selectedOptionId: optionId,
                        options: updatedPull.options,
                        totalVotes: updatedPull.totalVotes,
                    });
                }
            }
        } catch (error) {
            console.error('Vote error:', error);
        }
    }, []);

    const handleToggleLike = useCallback(async (pullId: string) => {
        const accessToken = userDataRef.current?.data?.tokens?.access;
        if (!accessToken) return;

        try {
            // Optimistic update
            setPulls((prev) =>
                prev.map((item) =>
                    item.id === pullId ? { ...item, isLiked: !item.isLiked, likes: item.likes + (item.isLiked ? -1 : 1) } : item
                )
            );

            const headers = { Authorization: `Bearer ${accessToken} ` };
            await apiCall('POST', (apiEndPoints as any).POLL_LIKE(pullId), null, headers);

            DeviceEventEmitter.emit('POLL_UPDATED', {
                id: pullId,
                isLiked: !pulls.find(p => p.id === pullId)?.isLiked // This is a bit lazy but we emit the new state
            });
        } catch (error) {
            console.error('Toggle like error:', error);
        }
    }, []);

    const handleAvatarPress = useCallback((item: PollCardItem) => {
        if (item.creatorId) {
            const currentId = userDataRef.current?.data?.user?.id;
            if (item.creatorId && currentId && String(item.creatorId) === String(currentId)) {
                // @ts-ignore
                navigation.navigate('MainTabs', { screen: 'Profile' });
            } else {
                // @ts-ignore
                navigation.navigate('OtherUserProfile', { userId: item.creatorId, userName: item.friendName });
            }
        }
    }, [navigation]);

    const handleReport = useCallback(async (item: PollCardItem, categories: string) => {
        if (!userDataRef.current?.data?.tokens?.access || !item.id) return;

        try {
            const headers = { Authorization: `Bearer ${userDataRef.current.data.tokens.access} ` };
            const reasonMap: Record<string, string> = {
                'Spam': 'spam',
                'Sexual content': 'sexual_content',
                'Profanity': 'profanity',
                'Harassment': 'harassment',
                'Other': 'other',
            };

            const selectedReason = categories.split(', ')[0];
            const apiReason = reasonMap[selectedReason] || 'other';

            const payload = { reason: apiReason, detail: categories };
            const response = await apiCall('POST', (apiEndPoints as any).POLL_REPORT(item.id), payload, headers);

            if (response?.status === 200 || response?.status === 201) {
                showCustomAlertMessage('Success', 'Poll reported successfully', 'success');
                setPulls((prev) => prev.filter((pull) => pull.id !== item.id));
            }
        } catch (error) {
            console.error('Report poll error:', error);
        }
    }, []);

    const handleNotInterested = useCallback(async (item: PollCardItem) => {
        if (!userDataRef.current?.data?.tokens?.access || !item.id) return;

        try {
            const headers = { Authorization: `Bearer ${userDataRef.current.data.tokens.access} ` };
            const response = await apiCall('POST', (apiEndPoints as any).POLL_NOT_INTERESTED(item.id), {}, headers);

            if (response?.status === 200 || response?.status === 201) {
                setPulls((prev) => prev.filter((pull) => pull.id !== item.id));
            }
        } catch (error) {
            console.error('Not interested error:', error);
        }
    }, []);

    const handleBlockUser = useCallback(async (item: PollCardItem) => {
        if (!userDataRef.current?.data?.tokens?.access || !item.creatorId) return;

        try {
            const headers = { Authorization: `Bearer ${userDataRef.current.data.tokens.access} ` };
            const response = await apiCall('POST', (apiEndPoints as any).USER_BLOCK(item.creatorId), null, headers);

            if (response?.status === 200 || response?.status === 201) {
                setPulls((prev) => prev.filter((pull) => pull.creatorId !== item.creatorId));
            }
        } catch (error) {
            console.error('Block user error:', error);
        }
    }, []);

    const handleDeletePull = useCallback(async (pullId: string) => {
        if (!userDataRef.current?.data?.tokens?.access) return;

        try {
            const headers = { Authorization: `Bearer ${userDataRef.current.data.tokens.access}` };
            const response = await apiCall('DELETE', (apiEndPoints as any).POLL_DELETE(pullId), null, headers);

            if (response?.status === 200 || response?.status === 204) {
                showCustomAlertMessage('Success', 'Pull deleted successfully', 'success');
                setPulls((prev) => prev.filter((item) => item.id !== pullId));

                // If it's the last pull or we're at the end, navigation might need handling
                if (pulls.length <= 1) {
                    navigation.goBack();
                }
            } else {
                showCustomAlertMessage('Error', 'Failed to delete pull', 'danger');
            }
        } catch (error) {
            console.error('Delete pull error:', error);
            showCustomAlertMessage('Error', 'An error occurred during deletion', 'danger');
        }
    }, [pulls.length, navigation]);

    const handleCommentUpdate = useCallback((pullId: string, delta: number = 1) => {
        setPulls((prev) =>
            prev.map((pull) =>
                pull.id === pullId ? { ...pull, comments: Math.max(0, (pull.comments || 0) + delta) } : pull
            )
        );
        DeviceEventEmitter.emit('POLL_UPDATED', {
            id: pullId,
            comments: Math.max(0, (pulls.find(p => p.id === pullId)?.comments || 0) + delta)
        });
    }, [pulls]);

    const handleShareSuccess = useCallback((pullId: string) => {
        setPulls((prev) =>
            prev.map((pull) =>
                pull.id === pullId ? { ...pull, shares: (pull.shares || 0) + 1 } : pull
            )
        );
    }, []);

    const handleLoadMore = useCallback(async () => {
        if (!nextPageUrl || isNextPageLoading) return;

        try {
            setIsNextPageLoading(true);
            const accessToken = userDataRef.current?.data?.tokens?.access;
            if (!accessToken) return;

            const headers = { Authorization: `Bearer ${accessToken}` };
            const response = await apiCall('GET', nextPageUrl, null, headers);

            if (response?.status === 200) {
                const data = response.data;
                // Standard DRF pagination uses 'results', but some of our screens wrap it in 'polls'
                const pollsData = data.polls || data;
                const polls = pollsData.results || (Array.isArray(data) ? data : []);
                setNextPageUrl(pollsData.next || null);

                const transformedPolls: PollCardItem[] = polls.map((poll: any) => ({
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
                        poll.created_by?.username || 'User',
                    friendAvatar: poll.created_by?.profile_pic ? (poll.created_by.profile_pic.startsWith('http') ? poll.created_by.profile_pic : `https://api.pullapp.net${poll.created_by.profile_pic}`) : undefined,
                    totalVotes: poll.total_votes || 0,
                    hasVoted: poll?.is_voted || false,
                    selectedOptionId: (poll?.user_vote || poll?.user_choice || poll?.voted_choice || poll?.voted_choice_id) ? String((poll?.user_vote && typeof poll?.user_vote === 'object' ? poll?.user_vote.id : poll?.user_vote) || poll?.user_choice || poll?.voted_choice || poll?.voted_choice_id) : undefined,
                    likes: poll?.total_likes || 0,
                    shares: poll?.total_shares || poll?.shares_count || 0,
                    isAnonymous: poll.is_anonymous || poll.created_by?.is_anonymous_poll || false,
                }));

                setPulls((prev) => [...prev, ...transformedPolls]);
            }
        } catch (error) {
            console.error('Load more error:', error);
        } finally {
            setIsNextPageLoading(false);
        }
    }, [nextPageUrl, isNextPageLoading, userDataRef]);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
            <LinearGradient
                colors={['#022D5B', '#01050E', '#0A1A09']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.container}
            >
                <SafeAreaView style={styles.safeArea}>
                    <View style={styles.header}>
                        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>{title}</Text>
                        <View style={{ width: scale(34) }} />
                    </View>

                    <View style={styles.content}>
                        <ReelsFeed
                            pulls={pulls}
                            initialIndex={initialIndex}
                            onOptionSelect={handleOptionSelect}
                            onToggleLike={handleToggleLike}
                            onAvatarPress={handleAvatarPress}
                            onReport={handleReport}
                            onNotInterested={handleNotInterested}
                            onBlockUser={handleBlockUser}
                            isMyPulls={isMyPulls}
                            hidePullResult={true}
                            onDeletePull={handleDeletePull}
                            onCommentUpdate={handleCommentUpdate}
                            onShareSuccess={handleShareSuccess}
                            autoOpenCommentsPollId={autoOpenCommentsPollId}
                            onLoadMore={handleLoadMore}
                            isNextPageLoading={isNextPageLoading}
                        // Add other handlers as needed
                        />
                    </View>
                </SafeAreaView>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#022D5B',
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: scale(16),
        paddingTop: verticalScale(10),
        paddingBottom: verticalScale(10),
        zIndex: 10,
    },
    backButton: {
        padding: scale(5),
    },
    backIcon: {
        width: scale(24),
        height: scale(24),
        resizeMode: 'contain',
        tintColor: '#FFFFFF',
    },
    headerTitle: {
        color: '#ffffff',
        fontSize: moderateScale(16),
        fontFamily: Fonts.semiBold,
        fontWeight: '600',
        flex: 1,
        textAlign: 'center',
        marginHorizontal: scale(16),
        textTransform: 'capitalize'
    },
    content: {
        flex: 1,
    },
});

export default ReelsFeedScreen;
