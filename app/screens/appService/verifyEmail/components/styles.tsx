import { StyleSheet, Platform, StatusBar } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { colors } from '../../../../theme/colors';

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

  // Content Styles (Same as Auth Flow)
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? 40 : 50,
  },

  // Subtitle Styles (Same as Auth Flow)
  subtitleContainer: {
    alignItems: 'center',
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: Fonts.regular,
    color: '#9ca3af',
    textAlign: 'center',
    lineHeight: 20,
  },
  emailText: {
    color: colors.commonWhiteColor,
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  changeEmailText: {
    fontSize: 13,
    fontFamily: Fonts.medium,
    color: '#22c55e',
    fontWeight: '500',
    textDecorationLine: 'underline',
  },

  // OTP Input Styles (Same as Auth Flow)
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
    paddingHorizontal: 0,
  },
  otpInput: {
    width: 52,
    height: 56,
    backgroundColor: '#1B2438',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#293346',
    fontSize: 18,
    fontWeight: '600',
    fontFamily: Fonts.semiBold,
    color: colors.commonWhiteColor,
    textAlign: 'center',
  },
  otpInputFilled: {
    borderColor: '#22c55e',
    borderWidth: 1.5,
  },

  // Button Styles (Same as Auth Flow)
  verifyButton: {
    marginTop: 8,
    marginBottom: 24,
  },

  // Resend Styles (Same as Auth Flow)
  resendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  resendText: {
    fontSize: 14,
    fontFamily: Fonts.regular,
    color: colors.commonWhiteColor,
  },
  resendLink: {
    fontSize: 14,
    fontFamily: Fonts.medium,
    color: '#22c55e',
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  resendDisabled: {
    color: '#6b7280',
    opacity: 0.5,
  },
});
