import React from 'react';
import { View, Text, TouchableOpacity, FlatList, Image, ListRenderItem } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { BACK_GREY_ICON } from '../../../../theme/constantImages';

export interface BlockedUser {
  id: string;
  name: string;
  bio: string;
  avatar?: string;
  profilePic?: string;
  initials?: string;
  isGhost?: boolean;
  username?: string;
}

interface BlockedUsersViewProps {
  blockedUserCount: number;
  blockedUsers: BlockedUser[];
  refreshing: boolean;
  onBack: () => void;
  onRefresh: () => void;
  renderBlockedUserItem: ListRenderItem<BlockedUser>;
}

const BlockedUsersView: React.FC<BlockedUsersViewProps> = ({
  blockedUserCount,
  blockedUsers,
  refreshing,
  onBack,
  onRefresh,
  renderBlockedUserItem,
}) => {
  return (
    <View style={styles.container}>
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#0E2A42', '#0E1928', '#0E1015']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        locations={[0, 0.5, 1]}
        style={styles.headerGradient}
      >
        {/* Status Bar Spacer */}
        <View style={styles.statusBarSpacer} />

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Block List</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Blocked User Count */}
      <View style={styles.countContainer}>
        <Text style={styles.countText}>{blockedUserCount} list</Text>
      </View>

      {/* Blocked Users List */}
      <FlatList
        data={blockedUsers}
        renderItem={renderBlockedUserItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={() => (
          <View style={styles.emptyFollowersContainer}>
            <Text style={styles.emptyFollowersText}>No blocked user available</Text>
          </View>
        )}
      />
    </View>
  );
};

export default BlockedUsersView;

