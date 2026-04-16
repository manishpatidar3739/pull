import React from 'react';
import { View, Text, TouchableOpacity, Image, FlatList, StyleSheet, Platform, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { Fonts } from '../../../../theme/Fonts';
import { BACK_WHITE_ICON, THREE_DOT_ICON, CHAT_TAB_GROUP_ICON, CHART_ICON, NEW_COMMUNITY_ICON } from '../../../../theme/constantImages';

export interface CommunityGroup {
    id: string;
    name: string;
    lastMessage: string;
    timestamp: string;
    icon?: any;
    unreadCount?: number;
}

interface CommunityHomeViewProps {
    communityName: string;
    groups: CommunityGroup[];
    onBack: () => void;
    onMenuPress: () => void;
    onAddGroup: () => void;
    onGroupPress: (group: CommunityGroup) => void;
}

const CommunityHomeView: React.FC<CommunityHomeViewProps> = ({
    communityName,
    groups,
    onBack,
    onMenuPress,
    onAddGroup,
    onGroupPress,
}) => {
    const insets = useSafeAreaInsets();

    const renderGroupItem = ({ item }: { item: CommunityGroup }) => (
        <TouchableOpacity
            style={styles.groupItem}
            onPress={() => onGroupPress(item)}
            activeOpacity={0.7}
        >
            <LinearGradient
                colors={['#4CAF50', '#2196F3']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.groupIconGradient}
            >
                <View style={styles.groupIconContainer}>
                    {item.icon ? (
                        <Image source={item.icon} style={styles.groupIcon} resizeMode="contain" />
                    ) : (
                        <View style={styles.defaultGroupIcon}>
                            <Text style={styles.groupInitial}>{item.name[0]}</Text>
                        </View>
                    )}
                </View>
            </LinearGradient>
            <View style={styles.groupContent}>
                <View style={styles.groupHeader}>
                    <Text style={styles.groupName}>{item.name}</Text>
                    <Text style={styles.groupTimestamp}>{item.timestamp}</Text>
                </View>
                <View style={styles.groupMessageContainer}>
                    <Image source={CHAT_TAB_GROUP_ICON} style={styles.statusIcon} resizeMode="contain" />
                    <Text style={styles.groupMessage} numberOfLines={1}>{item.lastMessage}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top || verticalScale(20) }]}>
                <TouchableOpacity onPress={onBack} style={styles.headerButton}>
                    <Image source={BACK_WHITE_ICON} style={styles.backIcon} />
                    <Text style={styles.headerTitle}>159</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onMenuPress} style={styles.headerButton}>
                    <Image source={THREE_DOT_ICON} style={styles.menuIcon} />
                </TouchableOpacity>
            </View>

            {/* Community Info */}
            <View style={styles.communityInfo}>
                <View style={styles.communityAvatarHouse}>
                    <Image
                        source={COMMUNITY_ICON}
                        style={styles.communityIconBackground}
                        resizeMode="contain"
                    />
                    <View style={{ position: 'absolute', top: '30%', justifyContent: 'center', alignItems: 'center', width: '100%', height: '70%' }}>
                        <Text style={[styles.communityInitialText, { fontSize: moderateScale(18), fontWeight: '700' }]}>
                            {communityName[0] ? communityName[0].toUpperCase() : 'C'}
                        </Text>
                    </View>
                </View>
                <View style={styles.communityTextContainer}>
                    <Text style={styles.communityName}>{communityName}</Text>
                    <Text style={styles.communityLabel}>Community</Text>
                </View>
            </View>

            <View style={styles.divider} />

            {/* Groups List */}
            <View style={styles.groupsSection}>
                <Text style={styles.groupsHeader}>Groups you're in</Text>
                <FlatList
                    data={groups}
                    renderItem={renderGroupItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.groupsList}
                    ListFooterComponent={() => (
                        <Text style={styles.footerText}>
                            Other groups added to the community will appear here. Community members can join these groups.
                        </Text>
                    )}
                />
            </View>

            {/* Add Group Button */}
            <View style={[styles.bottomContainer, { paddingBottom: insets.bottom || verticalScale(20) }]}>
                <TouchableOpacity style={styles.addGroupButton} onPress={onAddGroup}>
                    <Text style={styles.addGroupIcon}>+</Text>
                    <Text style={styles.addGroupText}>Add group</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A', // Dark WhatsApp background
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: scale(16),
        paddingBottom: verticalScale(12),
    },
    headerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: scale(8),
    },
    backIcon: {
        width: scale(20),
        height: scale(20),
        tintColor: '#ffffff',
        marginRight: scale(8),
    },
    headerTitle: {
        color: '#ffffff',
        fontSize: moderateScale(18),
        fontFamily: Fonts.semiBold,
    },
    menuIcon: {
        width: scale(24),
        height: scale(24),
        tintColor: '#ffffff',
    },
    communityInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: scale(20),
        paddingVertical: verticalScale(20),
    },
    communityAvatarHouse: {
        width: scale(60),
        height: scale(60),
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: scale(16),
    },
    communityIconBackground: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    },
    communityInitialText: {
        color: '#ffffff',
        fontFamily: Fonts.bold,
    },
    stackedIcon: {
        width: scale(30),
        height: scale(30),
        tintColor: '#94A3B8',
    },
    communityTextContainer: {
        flex: 1,
    },
    communityName: {
        color: '#ffffff',
        fontSize: moderateScale(22),
        fontFamily: Fonts.bold,
    },
    communityLabel: {
        color: '#94A3B8',
        fontSize: moderateScale(14),
        fontFamily: Fonts.regular,
        marginTop: verticalScale(4),
    },
    divider: {
        height: 1,
        backgroundColor: '#1E293B',
        width: '100%',
    },
    groupsSection: {
        flex: 1,
        paddingTop: verticalScale(20),
    },
    groupsHeader: {
        color: '#94A3B8',
        fontSize: moderateScale(14),
        fontFamily: Fonts.semiBold,
        paddingHorizontal: scale(20),
        marginBottom: verticalScale(10),
    },
    groupsList: {
        paddingHorizontal: scale(20),
    },
    groupItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: verticalScale(12),
    },
    groupIconGradient: {
        width: 50,
        height: 50,
        borderRadius: 10,
        padding: 2,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: scale(12),
    },
    groupIconContainer: {
        width: 46,
        height: 46,
        borderRadius: 8,
        backgroundColor: '#1E293B',
        justifyContent: 'center',
        alignItems: 'center',
    },
    groupIcon: {
        width: scale(30),
        height: scale(30),
        tintColor: '#ffffff',
    },
    defaultGroupIcon: {
        width: 46,
        height: 46,
        borderRadius: 8,
        backgroundColor: '#334155',
        justifyContent: 'center',
        alignItems: 'center',
    },
    groupInitial: {
        color: '#ffffff',
        fontSize: moderateScale(20),
        fontFamily: Fonts.bold,
    },
    groupContent: {
        flex: 1,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#1E293B',
        paddingBottom: verticalScale(12),
    },
    groupHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(4),
    },
    groupName: {
        color: '#ffffff',
        fontSize: moderateScale(16),
        fontFamily: Fonts.semiBold,
    },
    groupTimestamp: {
        color: '#94A3B8',
        fontSize: moderateScale(12),
        fontFamily: Fonts.regular,
    },
    groupMessageContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusIcon: {
        width: scale(14),
        height: scale(14),
        tintColor: '#94A3B8',
        marginRight: scale(4),
    },
    groupMessage: {
        color: '#94A3B8',
        fontSize: moderateScale(14),
        fontFamily: Fonts.regular,
    },
    footerText: {
        color: '#64748B',
        fontSize: moderateScale(14),
        fontFamily: Fonts.regular,
        textAlign: 'center',
        paddingHorizontal: scale(40),
        marginTop: verticalScale(40),
        lineHeight: moderateScale(20),
    },
    bottomContainer: {
        paddingHorizontal: scale(20),
        paddingTop: verticalScale(10),
    },
    addGroupButton: {
        backgroundColor: '#22C55E', // Green WhatsApp button
        height: verticalScale(50),
        borderRadius: moderateScale(25),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    addGroupIcon: {
        color: '#ffffff',
        fontSize: moderateScale(24),
        marginRight: scale(8),
    },
    addGroupText: {
        color: '#ffffff',
        fontSize: moderateScale(16),
        fontFamily: Fonts.bold,
    },
});

export default CommunityHomeView;
