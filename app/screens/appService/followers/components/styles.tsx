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
  countContainer: {
    paddingHorizontal: scale(16),
    paddingTop: 20
  },
  countText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(20),
  },
  followerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  followerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    width: scale(45),
    height: scale(45),
    borderRadius: scale(22.5),
    overflow: 'hidden',
    backgroundColor: '#364154',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    marginLeft: scale(12),
    flex: 1,
  },
  name: {
    color: '#ffffff',
    fontSize: moderateScale(13),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    marginBottom: verticalScale(2),
  },
  bio: {
    color: '#B0BAC9',
    fontSize: moderateScale(10),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  buttonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    marginLeft: scale(8),
  },
  followBackButton: {
    // paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    backgroundColor: '#0081DF',
    borderRadius: moderateScale(6),
    minWidth: scale(75),
    alignItems: 'center',
  },
  followBackButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  messageButton: {
    // paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    backgroundColor: '#1CA234',
    borderRadius: moderateScale(6),
    minWidth: scale(75),
    alignItems: 'center',
  },
  messageButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  removeButton: {
    // paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    backgroundColor: '#D53A3B',
    borderRadius: moderateScale(6),
    minWidth: scale(75),
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: verticalScale(60),
  },
  emptyFollowersContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(40),
  },
  emptyFollowersText: {
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    textAlign: 'center',
  },
});

