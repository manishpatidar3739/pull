import { StyleSheet, Platform, StatusBar } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { colors } from '../../../../theme/colors';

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
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: '#020A18',
  },
  filterTab: {
    flex: 1,
    paddingVertical: verticalScale(16),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  filterTabActive: {
    // Active state styling handled by text and underline
  },
  filterTabText: {
    color: '#9ca3af',
    fontSize: Platform.OS === 'android' ? moderateScale(14) : moderateScale(13),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  filterTabTextActive: {
    color: '#22c55e',
    fontWeight: '600',
  },
  filterTabUnderline: {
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
  listContent: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(20),
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(12),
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
});

