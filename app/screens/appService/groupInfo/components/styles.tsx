import { StyleSheet, Platform, StatusBar } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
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
    width: scale(24),
    height: scale(24),
    tintColor: '#B7C1CC',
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
  menuButton: {
    padding: scale(8),
    width: scale(40),
    height: scale(40),
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  menuIcon: {
    width: scale(24),
    height: scale(24),
    tintColor: '#B7C1CC',
    resizeMode: 'contain',
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#0f1419',
  },
  scrollContent: {
    paddingBottom: verticalScale(20),
  },
  // Profile Section
  profileSection: {
    alignItems: 'center',
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(25),
    paddingBottom: verticalScale(20),
  },
  groupAvatar: {
    width: scale(100),
    height: scale(100),
    borderRadius: scale(50),
    backgroundColor: '#364154',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(16),
  },
  groupAvatarSquare: {
    width: scale(96),
    height: scale(96),
    borderRadius: 12,
    backgroundColor: '#364154',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  groupAvatarGradientSquare: {

    width: scale(42),
    height: scale(42),
    borderRadius: verticalScale(10),
    backgroundColor: '#364154',
    justifyContent: 'center',
    alignItems: 'center',

    // width: scale(80),
    // height: scale(80),
    // borderRadius: 14,
    // padding: scale(2),
    // justifyContent: 'center',
    // alignItems: 'center',
    // marginBottom: verticalScale(16),
  },
  groupIconContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#364154',
  },
  groupIcon: {
    width: scale(45),
    height: scale(45),
    tintColor: '#ffffff',
  },
  groupAvatarCommunity: {
    width: scale(100),
    height: scale(100),
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(16),
  },
  communityIconBackground: {
    width: scale(100),
    height: scale(100),
    alignItems: 'center',
    justifyContent: 'center'
  },
  groupAvatarImage: {
    width: moderateScale(90),
    height: moderateScale(90),
    borderRadius: verticalScale(10)
  },
  houseShapeContainer: {
    width: moderateScale(85),
    height: moderateScale(85),
    overflow: 'hidden',
    marginTop: verticalScale(10),
  },
  houseMainBody: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '70%',
    backgroundColor: '#364154',
    borderBottomLeftRadius: scale(8),
    borderBottomRightRadius: scale(8),
  },
  houseRoof: {
    position: 'absolute',
    top: moderateScale(-15),
    left: '10%',
    width: '80%',
    height: '80%',
    backgroundColor: '#364154',
    transform: [{ rotate: '45deg' }],
    borderRadius: scale(8),
  },
  housePhotoWrapper: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
  },
  houseCornerBlocker: {
    position: 'absolute',
    width: '40%',
    height: '40%',
    backgroundColor: '#05182D', // Match background gradient
    transform: [{ rotate: '45deg' }],
  },
  houseCornerLeft: {
    top: moderateScale(-25),
    left: moderateScale(-25),
  },
  houseCornerRight: {
    top: moderateScale(-25),
    right: moderateScale(-25),
  },
  groupAvatarText: {
    color: '#ffffff',
    fontSize: moderateScale(40),
    fontFamily: Fonts.bold,
    fontWeight: '700',
    textAlign: 'center',
  },
  groupName: {
    color: '#ffffff',
    fontSize: moderateScale(20),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    textAlign: 'center',
  },
  // Bio Section
  bioSection: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(16),
  },
  bioLabel: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    marginBottom: verticalScale(8),
  },
  bioText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    lineHeight: moderateScale(20),
  },
  // Members Section
  membersSection: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(20),
  },
  membersLabel: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    marginBottom: verticalScale(16),
  },
  memberItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  memberInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: scale(8),
  },
  memberAvatar: {
    width: scale(45),
    height: scale(45),
    borderRadius: scale(24),
    backgroundColor: '#364154',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
  },
  memberAvatarImage: {
    width: '100%',
    height: '100%',
  },
  memberAvatarText: {
    color: '#ffffff',
    fontSize: moderateScale(18),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    textAlign: 'center',
  },
  memberDetails: {
    flex: 1,
  },
  memberName: {
    color: '#ffffff',
    fontSize: moderateScale(15),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    marginBottom: verticalScale(4),
  },
  memberStatus: {
    color: '#9ca3af',
    fontSize: moderateScale(13),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  memberBadges: {
    alignItems: 'flex-end',
  },
  adminBadge: {
    backgroundColor: '#4CAF50',
    borderRadius: moderateScale(12),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    marginBottom: verticalScale(4),
  },
  adminBadgeText: {
    color: '#ffffff',
    fontSize: moderateScale(11),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  postsDisabledText: {
    color: '#9ca3af',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  emptyMembersContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(40),
  },
  emptyMembersText: {
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  rowMenuIcon: {
    width: scale(16),
    height: scale(16),
    tintColor: '#9ca3af',
    resizeMode: 'contain',
    marginLeft: scale(8),
  },
});

