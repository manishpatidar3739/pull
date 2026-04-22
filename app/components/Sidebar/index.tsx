import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Platform,
  StatusBar,
  Image,
  Animated,
  Linking,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Fonts } from '../../theme/Fonts';
import {
  SIDEBAR_SETTINGS_ICON,
  SIDEBAR_MYSTATS_ICON,
  SIDEBAR_FAVOURITES_ICON,
  SIDEBAR_PULLOFDAY_ICON,
  SIDEBAR_CONTACTUS_ICON,
  SIDEBAR_HELPCENTRE_ICON,
  SIDEBAR_REPORTISSUE_ICON,
  SIDEBAR_ABOUTPULL_ICON,
  SIDEBAR_INVITEFRIENDS_ICON,
  SIDEBAR_RATEAPP_ICON,
  SIDEBAR_LOGOUT_ICON,
  SIDEBAR_CLOSE_ICON,
  USER_BLOCK_ICON,
} from '../../theme/constantImages';

interface SidebarProps {
  visible: boolean;
  onClose: () => void;
  onLogout: () => void;
  currentTab?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ visible, onClose, onLogout, currentTab }) => {
  const slideAnim = useRef(new Animated.Value(-400)).current;
  const navigation = useNavigation();

  useEffect(() => {
    if (visible) {
      // Slide in from left to right
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      // Slide out from right to left
      Animated.timing(slideAnim, {
        toValue: -400,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, slideAnim]);

  const handleMenuPress = (item: string) => {
    console.log(`Menu item pressed: ${item}`);

    if (item === 'Settings') {
      onClose();
      // @ts-ignore
      navigation.navigate('Settings', { from: currentTab });
    } else if (item === 'My Stats') {
      onClose();
      // @ts-ignore
      navigation.navigate('MyStats');
    } else if (item === 'Favorites') {
      onClose();
      // @ts-ignore
      navigation.navigate('Favorites');
    } else if (item === 'Pull of the Day') {
      onClose();
      // @ts-ignore
      navigation.navigate('PullOfTheDay');
    } else if (item === 'Contact Us') {
      onClose();
      Linking.openURL('https://www.pullapp.net/contact');
    } else if (item === 'Help Center') {
      onClose();
      // @ts-ignore
      // navigation.navigate('HelpSupport');
    } else if (item === 'Report Issue') {
      onClose();
      // @ts-ignore
      navigation.navigate('ReportIssue');
    } else if (item === 'Rate the App') {
      onClose();
      // @ts-ignore
      navigation.navigate('RateApp');
    } else if (item === 'Blocked Users') {
      onClose();
      // @ts-ignore
      navigation.navigate('BlockedUsers');
    } else if (item === 'About PULL') {
      onClose();
      // @ts-ignore
      navigation.navigate('AboutPull');
    }
    // Add navigation or actions for other items here
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        {/* Backdrop - Click to close */}
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={onClose}
        />

        {/* Sidebar - Does not close when clicked */}
        <Animated.View
          style={[
            styles.sidebarContainer,
            {
              transform: [{ translateX: slideAnim }],
            },
          ]}
        >
          <LinearGradient
            colors={['#1E322C', '#121826', '#121826']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            locations={[0, 0.3, 1]}
            style={styles.sidebar}
          >
            <SafeAreaView style={styles.safeArea}>
              {/* Close Button */}
              <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                <Image source={SIDEBAR_CLOSE_ICON} style={styles.closeIconImage} />
              </TouchableOpacity>

              <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
              >
                {/* ACCOUNT Section */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>ACCOUNT</Text>

                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => handleMenuPress('Settings')}
                  >
                    <Image source={SIDEBAR_SETTINGS_ICON} style={styles.menuIconImage} />
                    <Text style={styles.menuText}>Settings</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => handleMenuPress('My Stats')}
                  >
                    <Image source={SIDEBAR_MYSTATS_ICON} style={styles.menuIconImage} />
                    <Text style={styles.menuText}>My Stats</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => handleMenuPress('Favorites')}
                  >
                    <Image source={SIDEBAR_FAVOURITES_ICON} style={styles.menuIconImage} />
                    <Text style={styles.menuText}>Favorites</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => handleMenuPress('Pull of the Day')}
                  >
                    <Image source={SIDEBAR_PULLOFDAY_ICON} style={styles.menuIconImage} />
                    <Text style={styles.menuText}>Pull of the Day's</Text>
                  </TouchableOpacity>
                </View>

                {/* SUPPORT Section */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>SUPPORT</Text>

                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => handleMenuPress('Contact Us')}
                  >
                    <Image source={SIDEBAR_CONTACTUS_ICON} style={styles.menuIconImage} />
                    <Text style={styles.menuText}>Contact Us</Text>
                  </TouchableOpacity>

                  {/* <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => handleMenuPress('Help Center')}
                  >
                    <Image source={SIDEBAR_HELPCENTRE_ICON} style={styles.menuIconImage} />
                    <Text style={styles.menuText}>Help Center</Text>
                  </TouchableOpacity> */}

                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => handleMenuPress('Report Issue')}
                  >
                    <Image source={SIDEBAR_REPORTISSUE_ICON} style={styles.menuIconImage} />
                    <Text style={styles.menuText}>Report Issue</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => handleMenuPress('About PULL')}
                  >
                    <Image source={SIDEBAR_ABOUTPULL_ICON} style={styles.menuIconImage} />
                    <Text style={styles.menuText}>About PULL</Text>
                  </TouchableOpacity>
                </View>

                {/* MORE Section */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>MORE</Text>

                  {/* <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => handleMenuPress('Invite Friends')}
                  >
                    <Image source={SIDEBAR_INVITEFRIENDS_ICON} style={styles.menuIconImageGreen} />
                    <Text style={styles.menuTextGreen}>Invite Friends</Text>
                  </TouchableOpacity> */}

                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => handleMenuPress('Rate the App')}
                  >
                    <Image source={SIDEBAR_RATEAPP_ICON} style={styles.menuIconImageGreen} />
                    <Text style={styles.menuTextGreen}>Rate the App</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => handleMenuPress('Blocked Users')}
                  >
                    <Image source={USER_BLOCK_ICON} style={styles.menuIconImageGreen} />
                    <Text style={styles.menuTextGreen}>Blocked Users</Text>
                  </TouchableOpacity>
                </View>

                {/* Logout Button */}
                <TouchableOpacity
                  style={styles.logoutButton}
                  onPress={onLogout}
                >
                  <Image source={SIDEBAR_LOGOUT_ICON} style={styles.logoutIconImage} />
                  <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
              </ScrollView>
            </SafeAreaView>
          </LinearGradient>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  sidebarContainer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '70%',
    maxWidth: 290,
    zIndex: 10,
  },
  sidebar: {
    flex: 1,
    height: '100%',
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 16 : 20,
    paddingRight: 24,
  },
  closeIconImage: {
    width: 24,
    height: 24,
    tintColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    color: '#6B7280',
    letterSpacing: 1,
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Platform.OS === 'android' ? 14 : 12,
    paddingHorizontal: 4,
  },
  menuIconImage: {
    width: 24,
    height: 24,
    marginRight: 16,
    tintColor: '#97A3B6',
  },
  menuIconImageGreen: {
    width: 24,
    height: 24,
    marginRight: 16,
    tintColor: '#97A3B6',
  },
  menuText: {
    fontSize: Platform.OS === 'android' ? 17 : 16,
    fontFamily: Fonts.regular,
    fontWeight: '400',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
  menuTextGreen: {
    fontSize: Platform.OS === 'android' ? 17 : 16,
    fontFamily: Fonts.medium,
    fontWeight: '500',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 4,
    marginTop: 30,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  logoutIconImage: {
    width: 24,
    height: 24,
    marginRight: 16,
    tintColor: '#ef4444',
  },
  logoutText: {
    fontSize: Platform.OS === 'android' ? 17 : 16,
    fontFamily: Fonts.medium,
    fontWeight: '500',
    color: '#ef4444',
    letterSpacing: 0.2,
  },
});

export default Sidebar;

