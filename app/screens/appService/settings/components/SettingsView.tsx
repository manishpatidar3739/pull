import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Platform,
  FlatList,
  ListRenderItem,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BACK_GREY_ICON, RIGHT_ARROW_ICON, SETTINGS_RIGHT_ARROW_ICON } from '../../../../theme/constantImages';
import { SettingItem } from '../index';
import { styles } from './styles.tsx';

interface SettingsViewProps {
  settingsItems: SettingItem[];
  onBack: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({
  settingsItems,
  onBack,
}) => {
  const renderSettingItem: ListRenderItem<SettingItem> = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.settingItem}
        onPress={item.onPress}
        activeOpacity={0.7}
      >
        <View style={styles.settingLeft}>
          <Image 
            source={item.icon} 
            style={[styles.settingIcon, item.isDanger && styles.settingIconDanger]} 
          />
          <Text style={[styles.settingText, item.isDanger && styles.settingTextDanger]}>
            {item.title}
          </Text>
        </View>
        <Image source={SETTINGS_RIGHT_ARROW_ICON} style={styles.arrowIcon} />
      </TouchableOpacity>
    );
  };

  const keyExtractor = (item: SettingItem) => item.id;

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
          <Text style={styles.headerTitle}>Settings</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>
      
      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Content */}
      <FlatList
        data={settingsItems}
        renderItem={renderSettingItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.flatListContent}
        showsVerticalScrollIndicator={false}
        initialNumToRender={7}
        maxToRenderPerBatch={7}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
      />
    </>
  );
};

export default SettingsView;

