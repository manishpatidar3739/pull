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
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    backgroundColor: 'transparent',
    gap: scale(12),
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
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#202A3A',
    borderRadius: moderateScale(25),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
  },
  searchIcon: {
    width: scale(18),
    height: scale(18),
    tintColor: '#9ca3af',
    marginRight: scale(10),
    resizeMode: 'contain',
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    padding: 0,
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
  },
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
  trendingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(12),
    gap: scale(8),
  },
  trendingIcon: {
    width: scale(16),
    height: scale(16),
    resizeMode: 'contain',
  },
  trendingText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: verticalScale(20),
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(16),
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  userInfo: {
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
    borderWidth: 2,
    borderColor: 'transparent',
  },
  avatarContainerGreen: {
    borderColor: '#22c55e',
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
  followButton: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    backgroundColor: '#0081DF',
    borderRadius: moderateScale(6),
    minWidth: scale(80),
    alignItems: 'center',
  },
  followButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  messageButton: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    backgroundColor: '#1CA234',
    borderRadius: moderateScale(6),
    minWidth: scale(80),
    alignItems: 'center',
  },
  messageButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.medium,
    fontWeight: '500',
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
});

