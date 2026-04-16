import { StyleSheet, Platform, StatusBar, Dimensions } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { DimensionsScale } from '../../../../theme/Dimensions';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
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
  headerContent: {
    alignItems: 'center',
    marginHorizontal: scale(16),
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '500',
    marginBottom: verticalScale(1),
  },
  headerSubtitle: {
    color: '#9ca3af',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  headerPlaceholder: {
    width: scale(40),
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
    width: DimensionsScale.width,
    alignSelf: 'center'
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(24),
  },
  // Calculate grid item width for 4 items per row
  // Available width = screen width - left padding - right padding
  // Gap between items = 12px, so 3 gaps for 4 items
  // Item width = (available width - 3 gaps) / 4
  itemWidth: {
    width: (width - scale(40) - (scale(12) * 3)) / 4,
  },
  groupImageSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(24),
  },
  groupImageContainer: {
    width: scale(50),
    height: scale(50),
    backgroundColor: '#1B2438',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(16),
    borderWidth: 2,
    borderColor: '#3a4a5c',
  },
  groupImageContainerSquare: {
    width: scale(46),
    height: scale(46),
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  groupImageGradientSquare: {
    width: scale(50),
    height: scale(50),
    borderRadius: 12,
    padding: scale(2),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(16),
  },
  groupImageContainerCommunity: {
    width: scale(50),
    height: scale(50),
    borderRadius: 0,
    backgroundColor: 'transparent',
    overflow: 'visible',
    marginRight: scale(16),
  },
  communityIconBackground: {
    width: scale(50),
    height: scale(50),
    position: 'absolute',
  },
  communityAvatarInner: {
    width: '100%',
    height: '100%',
    marginTop: scale(14),
    justifyContent: 'center',
    alignItems: 'center',
  },
  descriptionSection: {
    marginBottom: verticalScale(20),
  },
  descriptionInput: {
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(12),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    borderWidth: 1,
    borderColor: '#3a4a5c',
    minHeight: verticalScale(80),
    textAlignVertical: 'top',
  },
  divider: {
    height: 1,
    backgroundColor: '#3a4a5c',
    marginVertical: verticalScale(16),
  },
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(4),
  },
  privacyTitle: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '500',
    marginBottom: verticalScale(2),
  },
  privacySubtitle: {
    color: '#9ca3af',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  groupImage: {
    width: '100%',
    height: '100%',
  },
  cameraIconContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#ffffff',
  },
  groupNameInput: {
    flex: 1,
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(30),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    color: '#ffffff',
    fontWeight: '500',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    borderWidth: 1,
    borderColor: '#3a4a5c',
  },
  placeholderText: {
    color: '#6B7280',
  },
  membersSection: {
    marginTop: verticalScale(8),
  },
  membersLabel: {
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    paddingVertical: verticalScale(10),
    paddingBottom: verticalScale(16)
  },
  membersList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  memberItem: {
    alignItems: 'center',
    marginBottom: verticalScale(16),
    marginRight: scale(12),
    width: (width - scale(40) - (scale(12) * 3)) / 4, // 4 items per row: (screen width - padding*2 - gaps*3) / 4
  },
  memberItemLastInRow: {
    marginRight: 0,
  },
  memberAvatar: {
    width: scale(60),
    height: scale(60),
    borderRadius: scale(30),
    backgroundColor: '#364154',
    marginBottom: verticalScale(8),
    overflow: 'hidden',
  },
  memberAvatarImage: {
    width: '100%',
    height: '100%',
  },
  memberName: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    textAlign: 'center',
  },
  buttonContainerWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    zIndex: 1000,
    elevation: Platform.OS === 'android' ? 8 : 0,
  },
  buttonContainer: {
    width: '100%',
    paddingTop: verticalScale(20),
    minHeight: Platform.OS === 'android' ? 96 : 92, // Button height (52-56) + padding (20 top + 16 bottom)
  },
  buttonSafeArea: {
    paddingTop: 0,
    paddingHorizontal: 0,
  },
  buttonWrapper: {
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(8),
  },
  emptyMembersContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(40),
    width: '100%',
  },
  emptyMembersText: {
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    textAlign: 'center',
  },
});

