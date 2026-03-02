import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';
import { CHECK_CIRCLE_ICON, RADIO_BUTTON_UNCHECKED_ICON, THREE_DOT_ICON } from '../../../../theme/constantImages';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { Fonts } from '../../../../theme/Fonts';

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
}

interface ChatPollCardProps {
    data: ChatPollData;
    onVote?: (pollId: string | number, choiceId: string | number) => void;
    onLongPress?: () => void;
    onShowResults?: () => void;
    isMe?: boolean;
}

const ChatPollCard: React.FC<ChatPollCardProps> = ({ data, onVote, onLongPress, onShowResults, isMe }) => {
    const { question, options, hasVoted, selectedOptionId } = data;

    const handleOptionPress = (choiceId: string | number) => {
        console.log('Poll Option Pressed:', choiceId, 'Has Voted:', hasVoted);
        if (!hasVoted) {
            onVote?.(data.id, choiceId);
        }
    };

    return (
        <View style={[styles.container, {
            // marginRight: isMe ? scale(12) : 0, marginLeft: isMe ? 0 : scale(12), 
            borderLeftWidth: 1, borderLeftColor: isMe ? '#098DE8' : '#85CC15'
        }]}>

            <View style={styles.headerRow}>

                <View style={{ width: '90%' }}>
                    <Text
                        style={styles.questionText}
                    // onLongPress={onLongPress}
                    >
                        {question}
                    </Text>
                </View>

                <View style={styles.menuIconButton}>
                    <TouchableOpacity

                        onPress={onShowResults}
                        activeOpacity={0.7}
                    >
                        <Image
                            source={THREE_DOT_ICON}
                            style={styles.menuIcon}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </View>


            </View>



            <View style={styles.optionsContainer}>
                {options.map((option) => {
                    const isSelected = String(selectedOptionId) === String(option.id);
                    const showResults = hasVoted || isSelected;
                    const percentage = option.percentage ?? 0;

                    return (
                        <TouchableOpacity
                            key={option.id}
                            style={[
                                styles.optionButton,
                                isSelected && styles.optionSelected
                            ]}
                            onPress={() => handleOptionPress(option.id)}
                            onLongPress={onLongPress}
                            disabled={hasVoted}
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
                                    <Text style={styles.optionText} numberOfLines={2}>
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
        borderRadius: moderateScale(8),
        paddingHorizontal: scale(16),
        paddingVertical: verticalScale(10),
        minHeight: verticalScale(40),
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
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
        flex: 1,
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
    },
    progressBarSelected: {
        backgroundColor: '#0B8DE9',
    },
});

export default ChatPollCard;
