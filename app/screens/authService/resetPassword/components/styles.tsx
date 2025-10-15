import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import { Fonts } from '../../../../theme/Fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 100,
    height: 100,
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
    marginBottom: 40,
    lineHeight: 20,
  },
  inputContainer: {
    marginBottom: 20,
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
  },
  inputIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
    tintColor: '#9ca3af',
  },
  input: {
    flex: 1,
    color: colors.commonWhiteColor,
    fontSize: 14,
    fontFamily: Fonts.regular,
    backgroundColor: 'transparent',
  },
  inputError: {
    borderColor: '#ef4444',
    borderWidth: 1,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    fontFamily: Fonts.regular,
    marginTop: 6,
    marginLeft: 4,
  },
  resetButton: {
    marginTop: 20,
  },
  backContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  backIcon: {
    color: '#B7C1CC',
    fontSize: 20,
    marginRight: 8,
  },
  backIconImage: {
    width: 20,
    height: 20,
    marginRight: 8,
    tintColor: '#B7C1CC',
  },
  backText: {
    fontSize: 15,
    fontFamily: Fonts.regular,
    color: '#B7C1CC',
  },
});

