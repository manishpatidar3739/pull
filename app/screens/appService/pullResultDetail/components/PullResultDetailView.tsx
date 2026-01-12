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
  activeFilter: 'young' | 'old';
  onBack: () => void;
  onRefresh: () => void;
  onFilterChange: (filter: 'young' | 'old') => void;
  renderUserItem: ListRenderItem<VoteUser>;
  youngCount: number;
  oldCount: number;
}

const PullResultDetailView: React.FC<PullResultDetailViewProps> = ({
  optionText,
  users,
  refreshing,
  activeFilter,
  onBack,
  onRefresh,
  onFilterChange,
  renderUserItem,
  youngCount,
  oldCount,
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
          <Text style={styles.headerTitle} numberOfLines={1}>{optionText}</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[
            styles.filterTab,
            activeFilter === 'young' && styles.filterTabActive
          ]}
          onPress={() => onFilterChange('young')}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.filterTabText,
            activeFilter === 'young' && styles.filterTabTextActive
          ]}>
            {'< 28y old'} ({youngCount})
          </Text>
          {activeFilter === 'young' && <View style={styles.filterTabUnderline} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterTab,
            activeFilter === 'old' && styles.filterTabActive
          ]}
          onPress={() => onFilterChange('old')}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.filterTabText,
            activeFilter === 'old' && styles.filterTabTextActive
          ]}>
            {'> 28y old'} ({oldCount})
          </Text>
          {activeFilter === 'old' && <View style={styles.filterTabUnderline} />}
        </TouchableOpacity>
      </View>

      {/* Tab Border */}
      <View style={styles.tabBorder} />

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

