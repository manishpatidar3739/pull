import React from 'react';
import { View, Text, TouchableOpacity, FlatList, Image, ListRenderItem, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { BACK_GREY_ICON } from '../../../../theme/constantImages';

export interface VoteUser {
  id: string;
  name: string;
  bio: string;
  email: string;
  avatar: string | null;
  age?: number;
  initials?: string;
}

interface PullResultDetailViewProps {
  optionText: string;
  users: VoteUser[];
  refreshing: boolean;
  onBack: () => void;
  onRefresh: () => void;
  renderUserItem: ListRenderItem<VoteUser>;
}

const PullResultDetailView: React.FC<PullResultDetailViewProps> = ({
  optionText,
  users,
  refreshing,
  onBack,
  onRefresh,
  renderUserItem,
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
          <View style={styles.placeholder} />
          <Text style={styles.headerTitle} numberOfLines={1}>{optionText}</Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Users List */}
      <FlatList
        data={users}
        renderItem={renderUserItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshing={refreshing}
        onRefresh={onRefresh}
      />
    </View>
  );
};

export default PullResultDetailView;

