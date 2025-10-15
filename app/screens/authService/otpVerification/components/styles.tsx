import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import { Fonts } from '../../../../theme/Fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: '20%',
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 24,
    zIndex: 10,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    color: '#B7C1CC',
    fontSize: 28,
    fontWeight: '400',
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    fontFamily: Fonts.bold,
    color: colors.commonWhiteColor,
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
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
  verifyButton: {
    marginTop: 8,
    marginBottom: 24,
  },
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
    textDecorationLine:'underline'
  },
  resendDisabled: {
    color: '#6b7280',
    opacity: 0.5,
  },
});

