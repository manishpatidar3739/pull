import React, { useState, useCallback, useEffect, useContext, useRef } from 'react';
import { View, StyleSheet, StatusBar, SafeAreaView, TouchableOpacity, Image, ActivityIndicator, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { BACK_WHITE_ICON } from '../../../theme/constantImages';
import { scale, verticalScale } from '../../../utils/scale';
import PollCard, { PollCardItem } from '../feed/components/PollCard';
import { UserContext } from '../../../utils/UserContext';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

const PollDetailScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    // @ts-ignore
    const { pollId, pollData } = route.params || {};
    const { userData }: any = useContext(UserContext);
    const userDataRef = useRef(userData);

    const [poll, setPoll] = useState<PollCardItem | null>(pollData || null);
    const [isLoading, setIsLoading] = useState(!pollData);

    useEffect(() => {
        userDataRef.current = userData;
    }, [userData]);

    const mapApiToPollItem = (data: any): PollCardItem => {
        const options = (data.choices || data.options || []).map((opt: any) => ({
            id: String(opt.id),
            text: opt.text || opt.option_text,
            percentage: opt.percentage || opt.vote_percentage || 0,
            voteCount: opt.votes_count || 0
        }));

        let selectedOptionId = data.voted_choice_id || data.user_vote || data.user_choice;
        if (typeof selectedOptionId === 'object' && selectedOptionId?.id) {
            selectedOptionId = selectedOptionId.id;
        }

        return {
            id: String(data.id),
            friendName: data.created_by?.display_name || data.created_by?.username || data.user?.display_name || data.user?.username || 'Unknown',
            friendAvatar: (data.created_by?.profile_pic || data.user?.profile_pic) ?
                ((data.created_by?.profile_pic || data.user?.profile_pic).startsWith('http') ?
                    (data.created_by?.profile_pic || data.user?.profile_pic) :
                    `https://api.pullapp.net${data.created_by?.profile_pic || data.user?.profile_pic}`) : undefined,
            question: data.question,
            options: options,
            views: data.total_views || 0,
            comments: data.total_comments || data.comments_count || 0,
            shares: data.total_shares || 0,
            selectedOptionId: selectedOptionId ? String(selectedOptionId) : undefined,
            hasVoted: data.is_voted || data.has_voted || (selectedOptionId !== null && selectedOptionId !== undefined),
            isLiked: data.is_liked || false,
            likes: data.total_likes || 0,
            totalVotes: data.total_votes || 0,
            creatorId: String(data.created_by?.id || data.user?.id)
        };
    };

    const fetchPollDetails = useCallback(async () => {
        if (!pollId) return;

        try {
            const accessToken = userDataRef.current?.data?.tokens?.access;
            const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined;
            // @ts-ignore
            const url = apiEndPoints.POLL_DETAILS(pollId);
            const response = await apiCall('GET', url, null, headers);

            if (response?.status === 200) {
                setPoll(mapApiToPollItem(response.data));
            }
        } catch (error: any) {
            console.error('Error fetching poll details:', error);
            if (error?.status === 403) {
                showCustomAlertMessage('Access Denied', error.message || 'You do not have permission to view this poll.', 'danger');
                navigation.goBack();
            }
        } finally {
            setIsLoading(false);
        }
    }, [pollId]);

    useEffect(() => {
        if (!pollData && pollId) {
            fetchPollDetails();
        }
    }, [pollData, pollId, fetchPollDetails]);

    const handleBack = () => {
        navigation.goBack();
    };

    // Interaction Handlers (Simplified version of FeedScreen handlers)

    const handleOptionSelect = async (pullId: string, optionId: string) => {
        if (!userDataRef.current?.data?.tokens?.access) return;

        // Optimistic update
        setPoll(prev => {
            if (!prev) return null;
            return {
                ...prev,
                selectedOptionId: optionId,
                hasVoted: true,
                // You might want to update percentages ideally, but simply marking selected is okay for now
            };
        });

        try {
            const headers = { Authorization: `Bearer ${userDataRef.current.data.tokens.access}` };
            const payload = { option_id: optionId };
            // @ts-ignore
            const response = await apiCall('POST', apiEndPoints.POLL_VOTE(pullId), payload, headers);

            if (response?.status === 200 || response?.status === 201) {
                // Re-fetch to get updated percentages
                fetchPollDetails();
            }
        } catch (error) {
            console.error('Vote error:', error);
        }
    };

    const handleToggleLike = async (pullId: string) => {
        if (!userDataRef.current?.data?.tokens?.access) return;

        setPoll(prev => {
            if (!prev) return null;
            return {
                ...prev,
                isLiked: !prev.isLiked,
                likes: prev.likes + (prev.isLiked ? -1 : 1)
            };
        });

        try {
            const headers = { Authorization: `Bearer ${userDataRef.current.data.tokens.access}` };
            // @ts-ignore
            await apiCall('POST', apiEndPoints.POLL_LIKE(pullId), null, headers);
        } catch (error) {
            console.error('Like error:', error);
        }
    };

    const handleShare = (item: PollCardItem) => {
        // Show share options
    };

    const handleMenu = (item: PollCardItem) => {
        // Show menu
    };

    const handleForwardToGroup = (item: PollCardItem) => {
        // @ts-ignore
        // showCustomAlertMessage('Forward to group feature coming soon', 'info');
    };

    const handleNotInterested = async (item: PollCardItem) => {
        // Implement if needed
    };

    const handleBlockUser = async (item: PollCardItem) => {
        // Implement if needed
    };

    const handleReport = async (item: PollCardItem, category: string) => {
        if (!userDataRef.current?.data?.tokens?.access) return;
        try {
            const headers = { Authorization: `Bearer ${userDataRef.current.data.tokens.access}` };
            const payload = { category };
            // @ts-ignore
            await apiCall('POST', apiEndPoints.POLL_REPORT(item.id), payload, headers);
            showCustomAlertMessage('Success', 'Report submitted successfully', 'success');
        } catch (error) {
            console.error('Report error:', error);
        }
    };

    const handleAvatarPress = (item: PollCardItem) => {
        // @ts-ignore
        if (String(item.creatorId) === String(userData?.data?.user?.id)) {
            // @ts-ignore
            navigation.navigate('MainTabs', { screen: 'Profile' });
        } else {
            // @ts-ignore
            navigation.navigate('OtherUserProfile', { userId: item.creatorId, userName: item.friendName });
        }
    };
    const handleCommentUpdate = (pullId: string, delta: number = 1) => {
        setPoll(prev => {
            if (!prev) return null;
            return {
                ...prev,
                comments: Math.max(0, (prev.comments || 0) + delta)
            };
        });
    };

    if (isLoading) {
        return (
            <View style={styles.container}>
                <LinearGradient
                    colors={['#022D5B', '#01050E', '#0A1A09']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.container}
                >
                    <SafeAreaView style={styles.safeArea}>
                        <View style={styles.header}>
                            <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                                <Image source={BACK_WHITE_ICON} style={styles.backIcon} />
                            </TouchableOpacity>
                            <View style={{ flex: 1 }} />
                        </View>
                        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                            <ActivityIndicator size="large" color="#FFF" />
                        </View>
                    </SafeAreaView>
                </LinearGradient>
            </View>
        );
    }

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
                            <Image source={BACK_WHITE_ICON} style={styles.backIcon} />
                        </TouchableOpacity>
                        {/* <Text style={styles.headerTitle}>Poll Detail</Text> */}
                        <View style={{ flex: 1 }} />
                    </View>

                    <View style={styles.content}>
                        {poll ? (
                            <PollCard
                                item={poll}
                                onOptionSelect={handleOptionSelect}
                                onToggleFavorite={handleToggleLike} // Using Like handler for Favorite icon based on FeedScreen logic
                                onToggleLike={handleToggleLike}
                                onShare={handleShare}
                                onMenu={handleMenu}
                                onForwardToGroup={handleForwardToGroup}
                                onNotInterested={handleNotInterested}
                                onBlockUser={handleBlockUser}
                                onReport={handleReport}
                                onAvatarPress={handleAvatarPress}
                                onCommentUpdate={handleCommentUpdate}
                            />
                        ) : (
                            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={{ color: 'white' }}>Poll not found</Text>
                            </View>
                        )}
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
        // height: verticalScale(50),
    },
    backButton: {
        padding: scale(5),
        marginRight: scale(10),
    },
    backIcon: {
        width: scale(20),
        height: scale(20),
        resizeMode: 'contain',
        tintColor: '#FFFFFF',
    },
    headerTitle: {
        color: '#FFFFFF',
        fontSize: verticalScale(18),
        fontWeight: '600',
    },
    content: {
        flex: 1,
        paddingHorizontal: scale(16),
    }
});

export default PollDetailScreen;
