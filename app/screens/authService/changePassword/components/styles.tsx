import { StyleSheet, Platform } from 'react-native';
import { colors } from '../../../../theme/colors';
import { Fonts } from '../../../../theme/Fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? 16 : 20,
    paddingBottom: Platform.OS === 'android' ? 20 : 0,
    justifyContent: Platform.OS === 'android' ? 'flex-start' : undefined,
  },
  inputContainer: {
    marginBottom: Platform.OS === 'android' ? 18 : 20,
  },
  label: {
    color: '#8e9aaf',
    fontSize: Platform.OS === 'android' ? 13 : 13,
    fontFamily: Fonts.medium,
    marginBottom: Platform.OS === 'android' ? 8 : 10,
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
    height: Platform.OS === 'android' ? 56 : 52,
    minHeight: Platform.OS === 'android' ? 56 : 52,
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
    fontSize: Platform.OS === 'android' ? 15 : 14,
    fontFamily: Fonts.regular,
    backgroundColor: 'transparent',
    paddingVertical: Platform.OS === 'android' ? 0 : undefined,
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
  changePasswordButton: {
    marginTop: Platform.OS === 'android' ? 12 : 8,
    marginBottom: Platform.OS === 'android' ? 20 : 24,
  },
  backContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Platform.OS === 'android' ? 16 : 12,
    marginTop: Platform.OS === 'android' ? 8 : 0,
  },
  backIcon: {
    color: '#B7C1CC',
    fontSize: 20,
    marginRight: 8,
  },
  backIconImage: {
    width: Platform.OS === 'android' ? 18 : 20,
    height: Platform.OS === 'android' ? 18 : 20,
    marginRight: 8,
    tintColor: '#B7C1CC',
  },
  backText: {
    fontSize: Platform.OS === 'android' ? 15 : 15,
    fontFamily: Fonts.regular,
    color: '#B7C1CC',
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

