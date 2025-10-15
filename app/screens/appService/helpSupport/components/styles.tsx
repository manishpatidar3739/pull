import { StyleSheet, Platform, StatusBar } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

export const styles = StyleSheet.create({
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

  // Tabs Styles (Same as Notifications)
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#020A18',
  },
  tab: {
    flex: 1,
    paddingVertical: verticalScale(16),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  tabText: {
    color: '#9ca3af',
    fontSize: Platform.OS === 'android' ? moderateScale(14) : moderateScale(13),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  tabTextActive: {
    color: '#22c55e',
    fontWeight: '600',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -2,
    left: -20,
    right: -20,
    height: 2,
    backgroundColor: '#22c55e',
    borderRadius: 0,
  },
  tabBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
  },

  // Content Styles
  flatListContent: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(20),
  },

  // FAQ Card Styles
  faqCard: {
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(12),
    marginBottom: verticalScale(12),
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2a3a4c',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(16),
  },
  faqQuestion: {
    color: '#ffffff',
    fontSize: moderateScale(15),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    flex: 1,
    marginRight: scale(12),
    lineHeight: moderateScale(22),
  },
  faqIcon: {
    width: moderateScale(10),
    height: moderateScale(10),
    tintColor: '#9ca3af',
    resizeMode: 'contain',
  },
  faqIconExpanded: {
    tintColor: '#84CC16',
    transform: [{ rotate: '180deg' }],
  },
  faqAnswerContainer: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(4),
    paddingBottom: verticalScale(16),
    borderTopWidth: 1,
    borderTopColor: '#2a3a4c',
  },
  faqAnswer: {
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    lineHeight: moderateScale(21),
    marginTop: verticalScale(8),
  },

  // Support Tab Styles
  supportContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(20),
  },
  supportText: {
    color: '#9ca3af',
    fontSize: moderateScale(16),
    fontFamily: Fonts.regular,
    textAlign: 'center',
  },
});

