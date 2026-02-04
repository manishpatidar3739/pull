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
  menuButton: {
    padding: scale(8),
    width: scale(40),
    height: scale(40),
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    width: scale(24),
    height: scale(24),
    tintColor: '#ffffff',
    resizeMode: 'contain',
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
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(4),
  },
  searchButton: {
    padding: scale(8),
    width: scale(40),
    height: scale(40),
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#97A3B6',
    resizeMode: 'contain',
  },
  menuDotButton: {
    width: scale(30),
    height: scale(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuDotIcon: {
    width: scale(24),
    height: scale(24),
    tintColor: '#97A3B6',
    resizeMode: 'contain',
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
  },

  // Tabs Styles (Same as MyStats)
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

  // FlatList Styles
  flatListContent: {
    paddingBottom: Platform.OS === 'ios' ? verticalScale(20) : verticalScale(20),
    paddingTop: 20
  },
  flatListContentEmpty: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Notification Card Styles
  notificationCard: {
    flexDirection: 'row',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(5),
    backgroundColor: 'transparent',
  },
  notificationCardUnread: {
    backgroundColor: 'rgba(132, 204, 22, 0.05)',
  },
  avatarContainer: {
    marginRight: scale(12),
    paddingTop: verticalScale(4),
  },
  avatar: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(24),
    backgroundColor: '#2BA4BA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconAvatar: {
    width: moderateScale(22),
    height: moderateScale(22),
  },
  iconCircle: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    backgroundColor: '#3c4045ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: moderateScale(15),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  notificationContent: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: verticalScale(6),
  },
  notificationTitle: {
    color: '#ffffff',
    fontSize: Platform.OS === 'android' ? moderateScale(15) : moderateScale(13),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    flex: 1,
    marginRight: scale(8),
  },
  notificationTime: {
    color: '#9ca3af',
    fontSize: Platform.OS === 'android' ? moderateScale(12) : moderateScale(11),
    fontFamily: Fonts.regular,
  },
  notificationMessage: {
    color: '#9ca3af',
    fontSize: Platform.OS === 'android' ? moderateScale(14) : moderateScale(13),
    fontFamily: Fonts.regular,
    lineHeight: Platform.OS === 'android' ? moderateScale(20) : moderateScale(19),
    marginBottom: verticalScale(12),
  },
  username: {
    color: '#ffffff',
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    textDecorationLine: 'underline'
  },

  // Action Buttons
  actionButtons: {
    flexDirection: 'row',
    gap: scale(12),
    marginTop: verticalScale(2),
  },
  actionButton: {
    paddingHorizontal: moderateScale(24),
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(8),
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: moderateScale(90),
  },
  acceptButton: {
    backgroundColor: '#22c55e',
  },
  acceptButtonText: {
    color: '#ffffff',
    fontSize: Platform.OS === 'android' ? moderateScale(14) : moderateScale(13),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  rejectButton: {
    backgroundColor: '#EF4444',
  },
  rejectButtonText: {
    color: '#ffffff',
    fontSize: Platform.OS === 'android' ? moderateScale(14) : moderateScale(13),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },

  // Empty State Styles
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(40),
    paddingVertical: verticalScale(60),
  },
  emptyIcon: {
    fontSize: moderateScale(64),
    marginBottom: verticalScale(20),
  },
  emptyTitle: {
    color: '#ffffff',
    fontSize: moderateScale(20),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: verticalScale(10),
  },
  emptyMessage: {
    color: '#9ca3af',
    fontSize: moderateScale(15),
    fontFamily: Fonts.regular,
    textAlign: 'center',
    lineHeight: moderateScale(22),
  },
  emptyText: {
    color: '#9ca3af',
    fontSize: moderateScale(16),
    fontFamily: Fonts.regular,
    marginTop: verticalScale(16),
  },

  // Error State Styles
  errorIcon: {
    fontSize: moderateScale(64),
    marginBottom: verticalScale(20),
  },
  errorTitle: {
    color: '#ffffff',
    fontSize: moderateScale(20),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: verticalScale(10),
  },
  errorMessage: {
    color: '#9ca3af',
    fontSize: moderateScale(15),
    fontFamily: Fonts.regular,
    textAlign: 'center',
    lineHeight: moderateScale(22),
    marginBottom: verticalScale(24),
  },
  retryButton: {
    backgroundColor: '#22c55e',
    paddingHorizontal: moderateScale(32),
    paddingVertical: verticalScale(14),
    borderRadius: moderateScale(12),
    ...Platform.select({
      ios: {
        shadowColor: '#22c55e',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  unreadDot: {
    width: moderateScale(10),
    height: moderateScale(10),
    borderRadius: moderateScale(5),
    backgroundColor: '#22c55e',
    position: 'absolute',
    top: -2,
    right: -2,
    borderWidth: 2,
    borderColor: '#3c4045ff', // Match iconCircle background
  },
});

