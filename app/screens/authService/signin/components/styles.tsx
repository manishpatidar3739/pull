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
    borderWidth: 3,
    borderColor: '#2563eb',
  },
  logoText: {
    fontSize: 60,
    fontWeight: '700',
    fontFamily: Fonts.bold,
    color: colors.greenAccent,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    fontFamily: Fonts.bold,
    color: colors.commonWhiteColor,
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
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
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#cbd5e1',
  },
  dividerText: {
    color: '#677489',
    paddingHorizontal: 20,
    fontSize: 13,
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    color: '#8e9aaf',
    fontSize: 13,
    fontFamily: Fonts.medium,
    marginBottom: 10,
    fontWeight: '500',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1B2438',
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#293346',
    height: 52,
    overflow: 'hidden',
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
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: Fonts.regular,
    backgroundColor: '#1B2438',
    paddingVertical: 0,
    height: '100%',
    zIndex: 10,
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
    color: '#22c55e',
    fontSize: 13,
    fontFamily: Fonts.medium,
    fontWeight: '500',
    textDecorationLine:'underline'
  },
  signUpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signUpText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: Fonts.regular,
  },
  signUpLink: {
    color: '#22c55e',
    fontSize: 13,
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    textDecorationLine:'underline'
  },
  eyeIconButton: {
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eyeIcon: {
    width: 20,
    height: 20,
    tintColor: '#9ca3af',
  },
});

