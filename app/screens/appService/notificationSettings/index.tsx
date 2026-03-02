import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import NotificationSettingsView from './components/NotificationSettingsView';
import CustomToggle from './components/CustomToggle';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { styles as settingStyles } from './components/styles';
import { UserContext } from '../../../utils/UserContext';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';

export interface SettingOption {
  id: string;
  title: string;
  subtitle?: string;
  enabled: boolean;
}

const NotificationSettingsScreen = ({ navigation }: any) => {
  const { userData }: any = React.useContext(UserContext);
  const [settings, setSettings] = useState<SettingOption[]>([
    {
      id: 'push_notification',
      title: 'Push Notification',
      enabled: true,
    },
    {
      id: 'votes',
      title: 'Votes',
      enabled: true,
    },
    {
      id: 'comments',
      title: 'Comments',
      enabled: true,
    },
    {
      id: 'shares',
      title: 'Shares',
      enabled: true,
    },
    {
      id: 'favorites',
      title: 'Favorites',
      enabled: true,
    },
    {
      id: 'new_polls',
      title: 'New Polls',
      enabled: true,
    },
    {
      id: 'mentions',
      title: 'Mentions',
      enabled: true,
    },
    {
      id: 'friend_follows',
      title: 'Friend Follows',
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

  const handleToggleSetting = async (settingId: string) => {
    let updatedSettings: SettingOption[] = [];
    setSettings((prevSettings) => {
      updatedSettings = prevSettings.map((setting) =>
        setting.id === settingId
          ? { ...setting, enabled: !setting.enabled }
          : setting
      );
      return updatedSettings;
    });

    // Determine the enabled status for the API body based on the updated state
    const getEnabled = (id: string, currentUpdatedSettings: SettingOption[]) =>
      currentUpdatedSettings.find(s => s.id === id)?.enabled ?? true;

    // We wait for the state update or use the computed values
    const body = {
      push: updatedSettings.find(s => s.id === 'push_notification')?.enabled ?? true,
      votes: updatedSettings.find(s => s.id === 'votes')?.enabled ?? true,
      comments: updatedSettings.find(s => s.id === 'comments')?.enabled ?? true,
      shares: updatedSettings.find(s => s.id === 'shares')?.enabled ?? true,
      favorites: updatedSettings.find(s => s.id === 'favorites')?.enabled ?? true,
      new_polls: updatedSettings.find(s => s.id === 'new_polls')?.enabled ?? true,
      mentions: updatedSettings.find(s => s.id === 'mentions')?.enabled ?? true,
      friend_follows: updatedSettings.find(s => s.id === 'friend_follows')?.enabled ?? true,
      app_updates: updatedSettings.find(s => s.id === 'app_updates')?.enabled ?? true,
      announcements: updatedSettings.find(s => s.id === 'app_updates')?.enabled ?? true,
    };

    try {
      const accessToken = userData?.data?.tokens?.access;
      if (!accessToken) return;

      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('POST', apiEndPoints.NOTIFICATION_SETTINGS_TOGGLE, body, headers);

      if (response?.status === 200 || response?.status === 201) {
        // Success
      } else {
        console.error('Failed to update notification settings', response);
      }
    } catch (error) {
      console.error('Error updating notification settings:', error);
    }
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

