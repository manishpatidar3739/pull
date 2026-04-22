import { StyleSheet, Platform, StatusBar } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  // Header Styles
  headerGradient: {
    backgroundColor: 'transparent',
  },
  statusBarSpacer: {
    height: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight || 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    backgroundColor: 'transparent',
  },
  backButton: {
    padding: scale(8),
    width: scale(40),
    height: scale(40),
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backIcon: {
    width: 24,
    height: 24,
    tintColor: '#B7C1CC',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: scale(16),
  },
  placeholder: {
    width: scale(40),
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
  },

  // Content Styles
  flatListContent: {
    paddingTop: verticalScale(8),
  },

  // Setting Item Styles
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(18),
    borderBottomWidth: 1,
    borderBottomColor: '#1e2936',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: scale(22),
    height: scale(22),
    tintColor: '#B7C1CC',
    resizeMode: 'contain',
    marginRight: scale(16),
  },
  settingIconDanger: {
    tintColor: '#ef4444',
  },
  settingText: {
    color: '#ffffff',
    fontSize: moderateScale(15),
    fontFamily: Fonts.regular,
    fontWeight: '600',
    flex: 1,
  },
  settingTextDanger: {
    color: '#ef4444',
  },
  arrowIcon: {
    width: scale(12),
    height: scale(12),
    tintColor: '#B7C1CC',
    resizeMode: 'contain',
  },
});

