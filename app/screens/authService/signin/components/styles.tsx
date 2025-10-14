import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import { Fonts } from '../../../../theme/Fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    paddingTop: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 120,
    height: 120,
  },
  logoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 26,
    backgroundColor: '#0a0f1a',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#1f2937',
  },
  logoText: {
    fontSize: 60,
    fontWeight: '700',
    fontFamily: Fonts.bold,
    color: colors.greenAccent,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    fontFamily: Fonts.bold,
    color: colors.commonWhiteColor,
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 17,
    fontFamily: Fonts.regular,
    color: '#9ca3af',
    textAlign: 'center',
    marginBottom: 32,
  },
  socialContainer: {
    gap: 12,
    marginBottom: 24,
  },
  socialButton: {
    height: 56,
    borderWidth: 1,
    borderColor: '#2d3748',
  },
  socialButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  googleButton: {
    marginTop: 0,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 28,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#3d4f62',
  },
  dividerText: {
    color: '#7b8794',
    paddingHorizontal: 20,
    fontSize: 15,
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    color: '#9ca3af',
    fontSize: 15,
    fontFamily: Fonts.medium,
    marginBottom: 10,
    fontWeight: '500',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2c3e50',
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#3d4f62',
    height: 52,
  },
  inputIcon: {
    fontSize: 22,
    marginRight: 14,
  },
  inputIconImage: {
    width: 20,
    height: 20,
    marginRight: 12,
    tintColor: '#9ca3af',
  },
  input: {
    flex: 1,
    color: colors.commonWhiteColor,
    fontSize: 17,
    fontFamily: Fonts.regular,
    backgroundColor: 'transparent',
  },
  inputError: {
    borderColor: '#ef4444',
    borderWidth: 1.5,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 13,
    fontFamily: Fonts.regular,
    marginTop: 6,
  },
  signInButton: {
    marginTop: 24,
    marginBottom: 4,
  },
  bottomLinks: {
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal:8,
    paddingBottom: 24,
  },
  forgotPassword: {
    color: '#84cc16',
    fontSize: 14,
    fontFamily: Fonts.medium,
    fontWeight: '500',
    textDecorationLine:'underline'
  },
  signUpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signUpText: {
    color: '#e5e7eb',
    fontSize: 14,
    fontFamily: Fonts.regular,
  },
  signUpLink: {
    color: '#84cc16',
    fontSize: 14,
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    textDecorationLine:'underline'
  },
});

