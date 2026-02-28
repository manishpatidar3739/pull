import { View, TouchableOpacity, Text, StyleSheet, Platform, Image } from 'react-native';
import React, { useContext } from 'react';
import { UserContext } from '../utils/UserContext';
import LinearGradient from 'react-native-linear-gradient';
import { Fonts } from '../theme/Fonts';
import { FEED_ICON, EXPLORE_ICON, NOTIFICATIONS_ICON, ACCOUNT_ICON, BOTTOM_PLUS_ICON } from '../theme/constantImages';

const MyTabBar = ({ state, descriptors, navigation }: any) => {
  const { unreadNotificationsCount, unreadMessagesCount }: any = useContext(UserContext);

  return (
    <View style={styles.tabBarWrapper}>
      {/* Center Plus Button - Positioned Above */}
      <View style={styles.centerButtonContainer} pointerEvents="box-none">
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            const parent = navigation.getParent();
            if (parent) {
              parent.navigate('CreatePull');
            } else {
              navigation.navigate('CreatePull');
            }
          }}
        >
          <Image source={BOTTOM_PLUS_ICON} style={styles.centerButtonImage} />
        </TouchableOpacity>
      </View>

      {/* Tab Bar with Gradient */}
      <LinearGradient
        colors={['#111111', '#111111']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        locations={[0, 0.5, 1]}
        style={styles.gradientContainer}
      >
        <View style={styles.container}>
          {state.routes.map((route: any, index: number) => {
            const isFocused = state.index === index;

            // Don't render anything for Create tab
            if (route.name === 'Create') {
              return <View key={index} style={styles.emptySpace} />;
            }

            const onPress = () => {
              const event = navigation.emit?.({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              }) || { defaultPrevented: false };

              if (isFocused && route.name === 'Feed') {
                navigation.navigate('Feed', { refresh: Date.now() });
              }

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            const getIcon = () => {
              switch (route.name) {
                case 'Feed':
                  return FEED_ICON;
                case 'Explore':
                  return EXPLORE_ICON;
                case 'Notifications':
                  return NOTIFICATIONS_ICON;
                case 'Profile':
                  return ACCOUNT_ICON;
                default:
                  return null;
              }
            };

            const getLabel = () => {
              switch (route.name) {
                case 'Feed':
                  return 'Feed';
                case 'Explore':
                  return 'Explore';
                case 'Notifications':
                  return 'Notifications';
                case 'Profile':
                  return 'Profile';
                default:
                  return route.name;
              }
            };

            const iconSource = getIcon();

            return (
              <TouchableOpacity
                key={index}
                accessibilityRole="button"
                accessibilityState={isFocused ? { selected: true } : {}}
                onPress={onPress}
                style={styles.tabButton}
              >
                <View>
                  {iconSource && (
                    <Image
                      source={iconSource}
                      style={[styles.icon, isFocused && styles.iconActive]}
                    />
                  )}
                  {route.name === 'Notifications' && unreadNotificationsCount > 0 && (
                    <View style={styles.badgeContainer}>
                      <Text style={styles.badgeText}>
                        {unreadNotificationsCount > 99 ? '99+' : unreadNotificationsCount}
                      </Text>
                    </View>
                  )}
                </View>
                <Text
                  style={[styles.label, isFocused && styles.labelActive]}
                  numberOfLines={1}
                  adjustsFontSizeToFit={true}
                  minimumFontScale={0.7}
                >
                  {getLabel()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  tabBarWrapper: {
    position: 'relative',
  },
  centerButtonContainer: {
    position: 'absolute',
    top: -40,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  centerButtonImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  gradientContainer: {
    borderTopWidth: 1,
    borderTopColor: '#364154',
  },
  container: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
    paddingTop: 5,
    alignItems: 'center',
  },
  emptySpace: {
    flex: 1,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 2,
  },
  icon: {
    width: 24,
    height: 24,
    marginBottom: 4,
    tintColor: '#E3E8EF',
  },
  iconActive: {
    tintColor: '#22c55e',
  },
  label: {
    fontSize: 12,
    color: '#E3E8EF',
    fontWeight: '600',
    fontFamily: Fonts.medium,
  },
  labelActive: {
    color: '#22c55e',
    fontFamily: Fonts.medium,
    fontWeight: '600',
    fontSize: 12,
  },
  badgeContainer: {
    position: 'absolute',
    right: -6,
    top: -4,
    backgroundColor: '#ff3b30',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderWidth: 1,
    borderColor: '#111111',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    fontFamily: Fonts.bold,
    textAlign: 'center',
    lineHeight: 14,
  },
});

export default MyTabBar;
