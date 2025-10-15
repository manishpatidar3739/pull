import { StyleSheet, Platform, StatusBar } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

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

  // Content Styles
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(24),
    paddingBottom: verticalScale(40),
  },

  // Input Group Styles
  inputGroup: {
    marginBottom: Platform.OS === 'android' ? verticalScale(18) : verticalScale(20),
  },
  label: {
    color: '#8e9aaf',
    fontSize: Platform.OS === 'android' ? moderateScale(13) : moderateScale(13),
    fontFamily: Fonts.medium,
    fontWeight: '500',
    marginBottom: Platform.OS === 'android' ? verticalScale(8) : verticalScale(10),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: '#293346',
    paddingHorizontal: scale(16),
    height: Platform.OS === 'android' ? scale(56) : scale(52),
    minHeight: Platform.OS === 'android' ? scale(56) : scale(52),
  },
  inputIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#9ca3af',
    resizeMode: 'contain',
    marginRight: scale(12),
  },
  input: {
    flex: 1,
    color: '#ffffff',
    fontSize: Platform.OS === 'android' ? moderateScale(15) : moderateScale(14),
    fontFamily: Fonts.regular,
    backgroundColor: 'transparent',
    paddingVertical: Platform.OS === 'android' ? 0 : undefined,
  },
  eyeButton: {
    padding: scale(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  eyeIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#9ca3af',
    resizeMode: 'contain',
  },

  // Error Styles
  inputError: {
    borderColor: '#ef4444',
    borderWidth: 1,
  },
  errorText: {
    color: '#ef4444',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    marginTop: verticalScale(6),
    marginLeft: scale(4),
  },

  // Button Styles
  buttonWrapper: {
    marginTop: verticalScale(12),
  },
});

