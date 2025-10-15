import React from 'react';
import { View, Text, TouchableOpacity, Image, Platform, StatusBar, FlatList, ListRenderItem } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BACK_GREY_ICON, BACK_WHITE_ICON } from '../../../../theme/constantImages';
import { SettingOption } from '../index';
import { styles } from './styles.tsx';

interface NotificationSettingsViewProps {
  settings: SettingOption[];
  onBack: () => void;
  renderSettingItem: ListRenderItem<SettingOption>;
}

const NotificationSettingsView: React.FC<NotificationSettingsViewProps> = ({
  settings,
  onBack,
  renderSettingItem,
}) => {
  const keyExtractor = (item: SettingOption) => item.id;

  return (
    <>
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
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notification Settings</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>
      
      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Content */}
      <FlatList
        data={settings}
        renderItem={renderSettingItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.flatListContent}
        showsVerticalScrollIndicator={false}
        initialNumToRender={4}
        maxToRenderPerBatch={4}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
      />
    </>
  );
};

export default NotificationSettingsView;

