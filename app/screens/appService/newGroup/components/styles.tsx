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
    paddingTop: verticalScale(12),
    paddingBottom: verticalScale(4),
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
  headerContent: {
    alignItems: 'flex-start',
    justifyContent: 'center',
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
  searchBarContainer: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(16),
    borderBottomWidth: 1,
    borderBottomColor: '#3a4a5c',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#202A3A',
    borderRadius: moderateScale(25),
    paddingHorizontal: scale(16),
    height: verticalScale(42),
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
    marginRight: scale(8),
  },
  clearButton: {
    padding: scale(4),
  },
  clearButtonCircle: {
    width: scale(20),
    height: scale(20),
    borderRadius: scale(10),
    backgroundColor: '#677489',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontWeight: '600',
    lineHeight: moderateScale(14),
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
  },
  listContent: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(100), // Space for button
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(12),
  },
  contactInfo: {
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

  checkboxContainer: {
    width: scale(21),
    height: scale(21),
    borderRadius: scale(12),
    borderWidth: 2,
    borderColor: '#ffffff',
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: scale(8),
  },
  checkboxSelected: {
    backgroundColor: '#3CBD53',
    borderColor: '#3CBD53',
  },
  checkmarkText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.bold,
    fontWeight: '700',
  },
  messageButton: {
    paddingVertical: verticalScale(6),
    backgroundColor: '#1CA234',
    borderRadius: moderateScale(6),
    minWidth: scale(75),
    alignItems: 'center',
    marginRight: scale(8),
  },
  messageButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(11),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: verticalScale(10),
    paddingBottom: Platform.OS === 'ios' ? verticalScale(34) : verticalScale(24),
    borderTopWidth: 1,
    borderTopColor: '#364154',
    zIndex: 1000,
    elevation: Platform.OS === 'android' ? 8 : 0,
  },
  buttonWrapper: {
    paddingHorizontal: scale(16),
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: verticalScale(60),
  },
  emptyContactsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(40),
  },
  emptyContactsText: {
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    textAlign: 'center',
  },
});

