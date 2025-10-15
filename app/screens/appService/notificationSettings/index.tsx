import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import NotificationSettingsView from './components/NotificationSettingsView';
import CustomToggle from './components/CustomToggle';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { styles as settingStyles } from './components/styles';

export interface SettingOption {
  id: string;
  title: string;
  subtitle?: string;
  enabled: boolean;
}

const NotificationSettingsScreen = ({ navigation }: any) => {
  const [settings, setSettings] = useState<SettingOption[]>([
    {
      id: 'push_notification',
      title: 'Push Notification',
      enabled: true,
    },
    {
      id: 'poll_activity',
      title: 'Poll Activity',
      subtitle: 'Votes, comments, share',
      enabled: true,
    },
    {
      id: 'friend_activity',
      title: 'Friend Activity',
      subtitle: 'News polls, mentions, requests',
      enabled: true,
    },
    {
      id: 'app_updates',
      title: 'App Update & Announcements',
      subtitle: 'Admin side update',
      enabled: true,
    },
  ]);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleToggleSetting = (settingId: string) => {
    setSettings((prevSettings) =>
      prevSettings.map((setting) =>
        setting.id === settingId
          ? { ...setting, enabled: !setting.enabled }
          : setting
      )
    );

    // Find the setting that was toggled
    const toggledSetting = settings.find((s) => s.id === settingId);
    if (toggledSetting) {
      const newState = !toggledSetting.enabled;
      showCustomAlertMessage(
        'Success',
        `${toggledSetting.title} ${newState ? 'enabled' : 'disabled'}`,
        'success'
      );
    }

    // API call to save settings
    // await apiService.updateNotificationSettings(settingId, !enabled);
  };

  // Render Functions
  const renderSettingItem = ({ item, index }: { item: SettingOption; index: number }) => {
    return (
      <View>
        <View style={settingStyles.settingItem}>
          <View style={settingStyles.settingTextContainer}>
            <Text style={settingStyles.settingTitle}>{item.title}</Text>
            {item.subtitle && (
              <Text style={settingStyles.settingSubtitle}>{item.subtitle}</Text>
            )}
          </View>
          <CustomToggle
            value={item.enabled}
            onToggle={() => handleToggleSetting(item.id)}
          />
        </View>
        {index < settings.length - 1 && <View style={settingStyles.divider} />}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        locations={[0, 0.5, 1]}
        style={styles.gradient}
      >
        <View style={styles.safeArea}>
          <NotificationSettingsView 
            settings={settings}
            onBack={handleBack}
            renderSettingItem={renderSettingItem}
          />
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#022D5B',
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  // Re-export styles from settingStyles for render functions
  ...settingStyles,
});

export default NotificationSettingsScreen;

