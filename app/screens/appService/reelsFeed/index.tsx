import React, { useState, useCallback, useContext, useRef, useEffect } from 'react';
import { View, StyleSheet, StatusBar, SafeAreaView, TouchableOpacity, Image, Text } from 'react-native';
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
import MyTabBar from '../../../navigation/tabBar';

const ReelsFeedScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { userData, fetchUnreadCount }: any = useContext(UserContext);
    const userDataRef = useRef(userData);

    // @ts-ignore
    const { pulls: initialPulls = [], initialIndex = 0, title = '', autoOpenCommentsPollId } = route.params || {};
    const [pulls, setPulls] = useState<PollCardItem[]>(initialPulls);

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
                navigation.navigate('OtherUserPofile', { userId: item.creatorId, userName: item.friendName });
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

    const handleCommentUpdate = useCallback((pullId: string) => {
        setPulls((prev) =>
            prev.map((pull) =>
                pull.id === pullId ? { ...pull, comments: (pull.comments || 0) + 1 } : pull
            )
        );
    }, []);

    const handleShareSuccess = useCallback((pullId: string) => {
        setPulls((prev) =>
            prev.map((pull) =>
                pull.id === pullId ? { ...pull, shares: (pull.shares || 0) + 1 } : pull
            )
        );
    }, []);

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
