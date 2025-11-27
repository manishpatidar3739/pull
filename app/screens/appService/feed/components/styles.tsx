import { StyleSheet, Platform, StatusBar } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerGradient: {
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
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
  },
  tabsContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    gap: scale(32),
    paddingHorizontal: scale(16),
  },
  tab: {
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(4),
    paddingBottom: verticalScale(10),
    position: 'relative',
  },
  tabActive: {
    // Active tab styling
  },
  activeIndicator: {
    position: 'absolute',
    bottom: verticalScale(-13),
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#22c55e',
    borderRadius: 0,
  },
  tabText: {
    color: '#9ca3af',
    fontSize: moderateScale(16),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  tabTextActive: {
    color: '#22c55e',
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  searchButton: {
    padding: scale(8),
    width: scale(40),
    height: scale(40),
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchIcon: {
    width: scale(22),
    height: scale(22),
    tintColor: '#97A3B6',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(100),
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: verticalScale(100),
  },
  emptyStateText: {
    color: '#9ca3af',
    fontSize: moderateScale(16),
    fontFamily: Fonts.regular,
  },
  friendsEmptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: verticalScale(80),
    paddingHorizontal: scale(20),
  },
  friendsIconContainer: {
    marginBottom: verticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  friendsIcon: {
    width: scale(50),
    height: scale(50),
    tintColor: '#9ca3af',
  },
  friendsEmptyTitle: {
    color: '#ffffff',
    fontSize: moderateScale(20),
    fontFamily: Fonts.bold,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: verticalScale(12),
  },
  friendsEmptySubtext: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    textAlign: 'center',
    marginBottom: verticalScale(40),
    opacity: 0.8,
  },
  findFriendsButton: {
    width: '75%',
    maxWidth: scale(280),
    borderRadius: moderateScale(8),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
    alignItems:'center',
    justifyContent:'center',
    flexDirection:'row',
    minHeight: verticalScale(48),
  },
  findFriendsPlusIcon: {
    color: '#111111',
    fontSize: moderateScale(20),
    fontFamily: Fonts.bold,
    lineHeight: moderateScale(24),
  },
  findFriendsButtonText: {
    color: '#111111',
    fontSize: moderateScale(15),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
     paddingLeft:verticalScale(10)
  },
});

