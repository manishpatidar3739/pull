import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';
import { CHECK_CIRCLE_ICON, RADIO_BUTTON_UNCHECKED_ICON, THREE_DOT_ICON, STATES_ICON, STAR_FILLED_ICON, STAR_UNFILLED_ICON, COMMENT_ICON, VOTE_REMAINING_ICON, VOTE_AGAIN_ICON } from '../../../../theme/constantImages';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { Fonts } from '../../../../theme/Fonts';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

interface ChatPollOption {
    id: string | number;
    text: string;
    percentage?: number;
    voteCount?: number;
}

interface ChatPollData {
    id: string | number;
    question: string;
    options: ChatPollOption[];
    totalVotes?: number;
    hasVoted?: boolean;
    selectedOptionId?: string | number;
    isShared?: boolean;
    commentsCount?: number;
    sharesCount?: number;
    category?: string;
    isFavorite?: boolean;
    allow_change_vote?: boolean;
    allow_multiple_votes?: boolean;
    votes_remaining?: number;
    max_votes_per_user?: number;
    voted_choice_ids?: number[];
}

interface ChatPollCardProps {
    data: ChatPollData;
    onVote?: (pollId: string | number, choiceId: string | number) => void;
    onLongPress?: () => void;
    onShowResults?: () => void;
    onToggleFavorite?: (pollId: string | number) => void;
    isMe?: boolean;
}

const ChatPollCard: React.FC<ChatPollCardProps> = ({ data, onVote, onLongPress, onShowResults, onToggleFavorite, isMe }) => {
    const { question, options, hasVoted, selectedOptionId, totalVotes = 0, isShared, commentsCount = 0, sharesCount = 0, category, isFavorite, allow_change_vote, allow_multiple_votes, votes_remaining, voted_choice_ids, max_votes_per_user } = data;

    const handleOptionPress = (choiceId: string | number) => {
        console.log('Poll Option Pressed:', choiceId, 'Has Voted:', hasVoted);
        // Allow voting if not voted, OR if change_vote is enabled, OR if multiple votes are allowed and there are remaining votes or it's a toggle
        if (!hasVoted || allow_change_vote || allow_multiple_votes) {
            onVote?.(data.id, choiceId);
        }
    };

    if (isShared) {
        return (
            <TouchableOpacity
                onPress={onShowResults}
                onLongPress={onLongPress}
                activeOpacity={0.9}
                style={[styles.sharedContainer, {
                    borderLeftWidth: 2,
                    borderLeftColor: isMe ? '#098DE8' : '#85CC15'
                }]}
            >
                <View style={styles.sharedHeader}>
                    <Text style={styles.sharedQuestion} numberOfLines={2}>
                        {question}
                    </Text>
                    <TouchableOpacity
                        onPress={(e) => {
                            e.stopPropagation();
                            onToggleFavorite?.(data.id);
                        }}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        activeOpacity={0.7}
                    >
                        <Image
                            source={isFavorite ? STAR_FILLED_ICON : STAR_UNFILLED_ICON}
                            style={[styles.starIcon, { tintColor: isFavorite ? '#00BFFF' : '#94A3B8' }]}
                        />
                    </TouchableOpacity>
                </View>

                <View style={styles.sharedFooter}>
                    <View style={styles.statItem}>
                        <Text style={styles.statText}>
                            {totalVotes.toLocaleString()} <Text style={styles.statLabel}>Votes</Text>
                        </Text>
                    </View>
                    <View style={[styles.statItem, { marginLeft: scale(15) }]}>
                        <Text style={styles.statText}>
                            {commentsCount.toLocaleString()} <Text style={styles.statLabel}>Comments</Text>
                        </Text>
                    </View>
                    <View style={styles.categoryBadge}>
                        <Text style={styles.categoryText}>{category || 'Uncategorized'}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    }

    return (
        <View style={[styles.container, {
            // marginRight: isMe ? scale(12) : 0, marginLeft: isMe ? 0 : scale(12), 
            borderLeftWidth: 1, borderLeftColor: isMe ? '#098DE8' : '#85CC15'
        }]}>

            <View style={styles.headerRow}>

                <View style={{ width: '100%' }}>
                    <Text
                        style={styles.questionText}
                    >
                        {question}
                    </Text>
                </View>


            </View>



            <View style={styles.optionsContainer}>
                {options.map((option) => {
                    const isSelected = (voted_choice_ids && voted_choice_ids.length > 0) ? voted_choice_ids.includes(Number(option.id)) : (selectedOptionId !== undefined && selectedOptionId !== null && String(selectedOptionId) === String(option.id));
                    const showResults = hasVoted || isSelected;
                    const percentage = option.percentage ?? 0;

                    return (
                        <TouchableOpacity
                            key={option.id}
                            style={[
                                styles.optionButton,
                                isSelected && styles.optionSelected,
                            ]}
                            onPress={() => handleOptionPress(option.id)}
                            onLongPress={onLongPress}
                            disabled={hasVoted && !allow_change_vote && !allow_multiple_votes}
                            activeOpacity={0.7}
                            delayLongPress={500}
                        >
                            <View style={styles.optionRow}>
                                <Image
                                    source={isSelected ? CHECK_CIRCLE_ICON : RADIO_BUTTON_UNCHECKED_ICON}
                                    style={styles.radioIcon}
                                    resizeMode="contain"
                                />
                                <View style={styles.optionContent}>
                                    <Text style={styles.optionText} numberOfLines={3}>
                                        {option.text}
                                    </Text>
                                    {showResults && (
                                        <Text style={styles.percentageText}>{percentage}%</Text>
                                    )}
                                </View>
                            </View>
                            {showResults && (
                                <View style={styles.progressBarContainer}>
                                    <View
                                        style={[
                                            styles.progressBar,
                                            { width: `${percentage}%` },
                                            isSelected && styles.progressBarSelected
                                        ]}
                                    />
                                </View>
                            )}
                        </TouchableOpacity>
                    );
                })}
            </View>

            <View style={styles.footerRow}>
                <TouchableOpacity
                    style={[styles.resultButton, !hasVoted && { opacity: 1 }]}
                    onPress={onShowResults}
                    activeOpacity={0.7}
                    disabled={!hasVoted}
                >
                    <Image
                        source={STATES_ICON}
                        style={styles.resultIcon}
                        resizeMode="contain"
                    />
                    <Text style={styles.totalVotesText}>
                        {totalVotes.toLocaleString()}
                    </Text>
                </TouchableOpacity>

                {/* Votes Remaining Icon (Bag icon) */}
                {allow_multiple_votes && (votes_remaining !== undefined || max_votes_per_user !== undefined) && (
                    <View style={[styles.statItem, { marginLeft: scale(15) }]}>
                        <Image
                            source={VOTE_REMAINING_ICON}
                            style={styles.voteSettingIcon}
                            resizeMode="contain"
                        />
                        <Text style={styles.totalVotesText}>
                            {votes_remaining ?? max_votes_per_user} <Text style={styles.voteLabelText}>Votes remaining</Text>
                        </Text>
                    </View>
                )}

                {/* Change Vote Button */}
                {allow_change_vote && (
                    <TouchableOpacity
                        style={styles.changeVoteBtnWrapper}
                        activeOpacity={0.7}
                        disabled={!hasVoted} // Only enabled if the user has actually cast a vote
                        onPress={() => {
                            // Clear all current votes to allow re-voting
                            if (voted_choice_ids && voted_choice_ids.length > 0) {
                                voted_choice_ids.forEach(id => onVote?.(data.id, id));
                            } else if (selectedOptionId !== undefined && selectedOptionId !== null) {
                                onVote?.(data.id, selectedOptionId);
                            }
                        }}
                    >
                        {hasVoted ? (
                            <View style={[styles.changeVoteGradientBorder, { borderWidth: 0.4, borderColor: "#ffffff" }]}>
                                <View style={styles.changeVoteBtnInner}>
                                    <Text style={[styles.changeVoteBtnText, { color: '#ffffff' }]}>
                                        Change Vote
                                    </Text>
                                </View>
                            </View>
                            // <LinearGradient
                            //     colors={['#00C6FF', '#0B8DE9']}
                            //     start={{ x: 0, y: 0 }}
                            //     end={{ x: 1, y: 0 }}
                            //     style={styles.changeVoteGradientBorder}
                            // >
                            //     <View style={styles.changeVoteBtnInner}>
                            //         <Text style={[styles.changeVoteBtnText, { color: '#ffffff' }]}>
                            //             Change Vote
                            //         </Text>
                            //     </View>
                            // </LinearGradient>
                        ) : (
                            <View style={[styles.changeVoteGradientBorder, { backgroundColor: '#677489' }]}>
                                <View style={styles.changeVoteBtnInner}>
                                    <Text style={[styles.changeVoteBtnText, { color: '#94A3B8' }]}>
                                        Change Vote
                                    </Text>
                                </View>
                            </View>
                        )}
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#364154', // Match chat input background
        borderRadius: moderateScale(8),
        paddingVertical: scale(20),
        paddingHorizontal: scale(15),
        width: width / 1.1,
        marginVertical: verticalScale(5),
        // alignSelf: 'center',
    },
    headerRow: {
        flexDirection: 'row',
        // justifyContent: 'flex-end',
        // alignItems: 'center',
        // height: verticalScale(30),
    },
    menuIconButton: {
        width: '10%',
        alignItems: 'flex-end'
    },
    footerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: verticalScale(16),
    },
    resultButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    resultIcon: {
        width: scale(20),
        height: scale(20),
        tintColor: '#fff',
        marginRight: scale(6),
    },
    totalVotesText: {
        color: '#fff',
        fontSize: moderateScale(15),
        fontFamily: Fonts.regular,
        fontWeight: '500',
    },
    menuIcon: {
        width: scale(20),
        height: scale(20),
        tintColor: '#ffffff',
    },
    questionText: {
        color: '#ffffff',
        fontSize: moderateScale(16),
        fontFamily: Fonts.semiBold,
        fontWeight: '600',
        textAlign: 'center',
        marginBottom: verticalScale(20),
        lineHeight: moderateScale(24),
    },
    optionsContainer: {
        gap: verticalScale(12),
    },
    optionButton: {
        borderWidth: 1,
        borderColor: '#677489',
        borderRadius: moderateScale(6),
        paddingHorizontal: scale(16),
        paddingVertical: verticalScale(10),
        justifyContent: 'center',
        position: 'relative',
    },
    optionSelected: {
        backgroundColor: 'rgba(11, 141, 233, 0.15)',
        borderColor: '#0B8DE9',
    },
    optionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        zIndex: 2,
    },
    radioIcon: {
        width: scale(22),
        height: scale(22),
        marginRight: scale(12),
        // tintColor: '#94A3B8',
    },
    optionContent: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    optionText: {
        color: '#ffffff',
        fontSize: moderateScale(12),
        fontWeight: '500',
        flexShrink: 1,
        marginRight: scale(8),
    },
    percentageText: {
        color: '#ffffff',
        fontSize: moderateScale(12),
        fontFamily: Fonts.bold,
    },
    progressBarContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 3,
        backgroundColor: 'rgba(71, 85, 105, 0.2)',
        zIndex: 1,
    },
    progressBar: {
        height: '100%',
        backgroundColor: 'rgba(148, 163, 184, 0.3)',
        borderBottomLeftRadius: moderateScale(20),
        borderBottomRightRadius: moderateScale(20),
    },
    progressBarSelected: {
        backgroundColor: '#0B8DE9',
    },
    sharedContainer: {
        backgroundColor: '#364154', // Slightly lighter dark background
        borderRadius: moderateScale(12),
        paddingVertical: verticalScale(16),
        paddingHorizontal: scale(16),
        width: width / 1.1,
        marginVertical: verticalScale(5),
    },
    sharedHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: verticalScale(12),
    },
    sharedQuestion: {
        flex: 1,
        color: '#ffffff',
        fontSize: moderateScale(13),
        fontFamily: Fonts.medium,
        fontWeight: '500',
        marginRight: scale(12),
    },
    starIcon: {
        width: scale(24),
        height: scale(24),
    },
    sharedFooter: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statText: {
        color: '#ffffff',
        fontSize: moderateScale(13),
        fontFamily: Fonts.medium,
        fontWeight: '500',
    },
    statLabel: {
        color: '#94A3B8',
        fontSize: moderateScale(13),
        fontFamily: Fonts.regular,
        fontWeight: '400',
    },
    categoryBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#677489',
        borderRadius: moderateScale(12),
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(5),
        marginLeft: 'auto',
        maxWidth: '40%',
        flexShrink: 1,
    },
    categoryText: {
        color: '#ffffff',
        fontSize: moderateScale(12),
        fontFamily: Fonts.medium,
        fontWeight: '500',
        flexShrink: 1,
        textTransform: 'capitalize'
    },
    voteSettingIcon: {
        width: scale(17),
        height: scale(17),
        tintColor: '#fff',
        marginRight: scale(6),
    },
    changeVoteBtnWrapper: {
        marginLeft: 'auto',
    },
    changeVoteGradientBorder: {
        borderRadius: moderateScale(20),
        padding: 1.5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    changeVoteBtnInner: {
        backgroundColor: '#364154', // match the container background
        borderRadius: moderateScale(19),
        paddingHorizontal: scale(12),
        paddingVertical: verticalScale(6),
        justifyContent: 'center',
        alignItems: 'center',
    },
    changeVoteBtnText: {
        fontSize: moderateScale(12),
        fontFamily: Fonts.medium,
        fontWeight: '500',
    },
    voteLabelText: {
        color: '#94A3B8',
        fontSize: moderateScale(13),
        fontFamily: Fonts.regular,
    }
});

export default ChatPollCard;
