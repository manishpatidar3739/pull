import React from 'react';
import { View, Text, TouchableOpacity, Image, Platform, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { MENU_ICON, SEARCH_ICON, MENU_DOT_ICON } from '../../../../theme/constantImages';
import { styles } from './styles';

interface NotificationsViewProps {
  onMenuPress: () => void;
  onSearchPress: () => void;
  onMenuDotPress: () => void;
}

const NotificationsView: React.FC<NotificationsViewProps> = ({ onMenuPress, onSearchPress, onMenuDotPress }) => {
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
          <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
            <Image source={MENU_ICON} style={styles.menuIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notifications</Text>
          <View style={styles.rightActions}>
            <TouchableOpacity style={styles.searchButton} onPress={onSearchPress}>
              <Image source={SEARCH_ICON} style={styles.searchIcon} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuDotButton} onPress={onMenuDotPress}>
              <Image source={MENU_DOT_ICON} style={styles.menuDotIcon} />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
      
      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.subtitle}>Coming Soon</Text>
      </View>
    </>
  );
};

export default NotificationsView;

