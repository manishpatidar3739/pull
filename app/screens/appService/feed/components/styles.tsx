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
  // Friend Pull Card Styles
  friendPullCardWrapper: {
    marginBottom: verticalScale(16),
    paddingHorizontal: scale(16),
    height:'100%',
    justifyContent:'center',
    position: 'relative',
  },
  frameImage: {
   width: '100%',
   height: verticalScale(30),
   bottom:verticalScale(8)
  },
  friendPullTimestamp: {
    color: '#8e9aaf',
    fontSize: moderateScale(10),
    fontFamily: Fonts.regular,
    marginBottom: verticalScale(6),
    paddingHorizontal: scale(2),
  },
  friendPullCard: {
    backgroundColor: '#111111',
    borderRadius: moderateScale(8),
    padding: scale(12),
    borderWidth:1,
    borderColor:'#364154',
    paddingVertical:verticalScale(20),
    position: 'relative',
    zIndex: 1,
  },
  friendPullHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(12),
  },
  friendPullAvatarContainer: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: '#2D3135',
    borderWidth: 1,
    borderColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  friendPullAvatarText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  friendPullStarButton: {
    padding: scale(4),
  },
  friendPullStarIcon: {
    width: scale(20),
    height: scale(20),
    resizeMode: 'contain',
  },
  friendPullQuestion: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    lineHeight: moderateScale(20),
    marginBottom: verticalScale(16),
    textAlign: 'center',
  },
  friendPullOptionsContainer: {
    marginBottom: verticalScale(12),
  },
  friendPullOption: {
    flexDirection: 'column',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#9ca3af',
    borderRadius: moderateScale(8),
    padding: scale(12),
    paddingVertical:verticalScale(10),
    marginBottom: verticalScale(10),
    overflow: 'hidden',
    position: 'relative',
  },
  friendPullOptionSelected: {
    borderColor: '#09578F',
    borderWidth: 2,
    backgroundColor: '#09578F',
  },
  friendPullOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  friendPullRadioIcon: {
    width: scale(20),
    height: scale(20),
    marginRight: scale(8),
  },
  friendPullOptionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
    minWidth: 0,
  },
  friendPullOptionText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '500',
    flex: 1,
    flexShrink: 1,
    marginRight: scale(8),
  },
  friendPullOptionPercentage: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    flexShrink: 0,
  },
  friendPullProgressBarContainer: {
    width: '100%',
    height: verticalScale(4),
    backgroundColor: 'rgba(156, 163, 175, 0.3)',
    borderRadius: moderateScale(2),
    overflow: 'hidden',
    marginTop: verticalScale(4),
  },
  friendPullProgressBarContainerSelected: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  friendPullProgressBar: {
    height: '100%',
    backgroundColor: '#9ca3af',
    borderRadius: moderateScale(2),
  },
  friendPullProgressBarSelected: {
    backgroundColor: '#ffffff',
    opacity: 0.8,
  },
  friendPullFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(16),
    justifyContent:'space-between'
  },
  friendPullIconButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(4),
  },
  friendPullIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#ffffff',
    resizeMode: 'contain',
  },
  friendPullIconText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  // Pull of the Day Header Styles
  pullOfTheDayHeader: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(16),
    alignItems: 'center',
  },
  pullOfTheDayImage: {
    width: scale(250),
    height: verticalScale(45),
  },
  timeLeftContainer: {
    alignItems: 'center',
    gap: scale(8),
  },
  timeLeftArrow: {
    width: scale(16),
    height: scale(16),
    tintColor: '#ffffff',
    resizeMode: 'contain',
  },
  timeLeftText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '600',
    bottom:verticalScale(5)
  },
});

