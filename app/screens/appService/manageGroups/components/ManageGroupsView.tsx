import { View, Text, TouchableOpacity, Image, FlatList, StyleSheet, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { Fonts } from '../../../../theme/Fonts';
import { ACCOUNT_CIRCLE_ICON, BOTTOM_PLUS_ICON } from '../../../../theme/constantImages';

export interface ManageGroupItem {
    id: string;
    name: string;
    subtext: string;
    icon?: any;
}

interface ManageGroupsViewProps {
    groups: ManageGroupItem[];
    currentCount: number;
    maxCount: number;
    onDone: () => void;
    onCreateNewGroup: () => void;
    onAddExistingGroup: () => void;
    onEditGroup: (group: ManageGroupItem) => void;
}

const ManageGroupsView: React.FC<ManageGroupsViewProps> = ({
    groups,
    currentCount,
    maxCount,
    onDone,
    onCreateNewGroup,
    onAddExistingGroup,
    onEditGroup,
}) => {
    const insets = useSafeAreaInsets();

    const renderGroupItem = ({ item }: { item: ManageGroupItem }) => (
        <View style={styles.groupItem}>
            <View style={styles.groupIconContainer}>
                <LinearGradient
                    colors={['#4CAF50', '#2196F3']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.groupIconGradient}
                >
                    <View style={styles.groupIconBg}>
                        {item.name === 'Announcements' ? (
                            <Text style={styles.emojiIcon}>📢</Text>
                        ) : (
                            <Text style={styles.emojiIcon}>💬</Text>
                        )}
                    </View>
                </LinearGradient>
            </View>
            <View style={styles.groupContent}>
                <Text style={styles.groupName}>{item.name}</Text>
                <Text style={styles.groupSubtext}>{item.subtext}</Text>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top || verticalScale(20) }]}>
                <TouchableOpacity onPress={onDone} style={styles.headerButton}>
                    <Text style={styles.headerButtonText}>Done</Text>
                </TouchableOpacity>
                <View style={styles.headerTitleContainer}>
                    <Text style={styles.headerTitle}>Manage groups</Text>
                    <Text style={styles.headerSubtitle}>{currentCount}/{maxCount}</Text>
                </View>
                <View style={styles.headerButton} /> {/* Placeholder for balance */}
            </View>

            <View style={styles.optionsSection}>
                <TouchableOpacity style={styles.optionItem} onPress={onCreateNewGroup}>
                    <View style={styles.optionIconContainer}>
                        <Image source={ACCOUNT_CIRCLE_ICON} style={styles.optionIcon} />
                    </View>
                    <Text style={styles.optionText}>Create new group</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.optionItem} onPress={onAddExistingGroup}>
                    <View style={styles.optionIconContainer}>
                        <Text style={styles.plusIcon}>+</Text>
                    </View>
                    <Text style={styles.optionText}>Add existing group</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.helperText}>
                Members can suggest existing groups for admin approval and add new groups directly. <Text style={styles.linkText}>View in Community Settings</Text>
            </Text>

            <View style={styles.listSection}>
                <View style={styles.listHeader}>
                    <Text style={styles.listTitle}>Groups in this community</Text>
                    <TouchableOpacity>
                        <Text style={styles.editButtonText}>EDIT</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.listCard}>
                    {groups.map((group) => (
                        <View key={group.id}>
                            {renderGroupItem({ item: group })}
                        </View>
                    ))}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: scale(16),
        paddingBottom: verticalScale(12),
        backgroundColor: '#1E293B',
    },
    headerButton: {
        width: scale(60),
        justifyContent: 'center',
    },
    headerButtonText: {
        color: '#ffffff',
        fontSize: moderateScale(16),
        fontFamily: Fonts.regular,
    },
    headerTitleContainer: {
        alignItems: 'center',
    },
    headerTitle: {
        color: '#ffffff',
        fontSize: moderateScale(16),
        fontFamily: Fonts.semiBold,
    },
    headerSubtitle: {
        color: '#94A3B8',
        fontSize: moderateScale(12),
        fontFamily: Fonts.regular,
    },
    optionsSection: {
        backgroundColor: '#1E293B',
        marginTop: verticalScale(20),
        marginHorizontal: scale(16),
        borderRadius: moderateScale(12),
        overflow: 'hidden',
    },
    optionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: scale(16),
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#334155',
    },
    optionIconContainer: {
        width: scale(36),
        height: scale(36),
        borderRadius: scale(18),
        backgroundColor: '#334155',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: scale(16),
    },
    optionIcon: {
        width: scale(20),
        height: scale(20),
        tintColor: '#ffffff',
    },
    plusIcon: {
        color: '#ffffff',
        fontSize: moderateScale(22),
        fontFamily: Fonts.bold,
    },
    optionText: {
        color: '#ffffff',
        fontSize: moderateScale(16),
        fontFamily: Fonts.regular,
    },
    helperText: {
        color: '#94A3B8',
        fontSize: moderateScale(12),
        fontFamily: Fonts.regular,
        paddingHorizontal: scale(16),
        paddingVertical: verticalScale(20),
        lineHeight: moderateScale(18),
    },
    linkText: {
        color: '#22C55E',
    },
    listSection: {
        paddingHorizontal: scale(16),
    },
    listHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(12),
    },
    listTitle: {
        color: '#94A3B8',
        fontSize: moderateScale(14),
        fontFamily: Fonts.semiBold,
    },
    editButtonText: {
        color: '#22C55E',
        fontSize: moderateScale(14),
        fontFamily: Fonts.semiBold,
    },
    listCard: {
        backgroundColor: '#1E293B',
        borderRadius: moderateScale(12),
        overflow: 'hidden',
    },
    groupItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: scale(16),
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#334155',
    },
    groupIconContainer: {
        marginRight: scale(16),
    },
    groupIconGradient: {
        width: scale(40),
        height: scale(40),
        borderRadius: 10,
        padding: 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    groupIconBg: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: '#0F172A',
        justifyContent: 'center',
        alignItems: 'center',
    },
    emojiIcon: {
        fontSize: moderateScale(20),
    },
    groupContent: {
        flex: 1,
    },
    groupName: {
        color: '#ffffff',
        fontSize: moderateScale(16),
        fontFamily: Fonts.semiBold,
    },
    groupSubtext: {
        color: '#94A3B8',
        fontSize: moderateScale(12),
        fontFamily: Fonts.regular,
        marginTop: verticalScale(2),
    },
});

export default ManageGroupsView;
