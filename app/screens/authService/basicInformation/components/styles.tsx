import { StyleSheet, Platform } from 'react-native';
import { colors } from '../../../../theme/colors';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale } from '../../../../utils/scale';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? 16 : 20,
    paddingBottom: Platform.OS === 'android' ? 20 : 0,
  },
  progressContainer: {
    flexDirection: 'row',
    marginBottom: Platform.OS === 'android' ? 24 : 32,
    gap: 8,
  },
  progressBarFilled: {
    flex: 1,
    height: 4,
    backgroundColor: '#22c55e',
    borderRadius: 2,
  },
  progressBarEmpty: {
    flex: 1,
    height: 4,
    backgroundColor: '#2d3e52',
    borderRadius: 2,
    position: 'relative',
    overflow: 'hidden',
  },
  title: {
    fontSize: Platform.OS === 'android' ? 28 : 30,
    fontWeight: '700',
    fontFamily: Fonts.bold,
    color: colors.commonWhiteColor,
    marginBottom: Platform.OS === 'android' ? 6 : 8,
    letterSpacing: Platform.OS === 'android' ? -0.3 : -0.5,
  },
  subtitle: {
    fontSize: Platform.OS === 'android' ? 14 : 15,
    fontFamily: Fonts.regular,
    color: '#9ca3af',
    marginBottom: Platform.OS === 'android' ? 24 : 32,
    lineHeight: Platform.OS === 'android' ? 20 : undefined,
  },
  inputContainer: {
    marginBottom: Platform.OS === 'android' ? 16 : 20,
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
  dateText: {
    paddingVertical: 0,
  },
  selectedText: {
    color: colors.commonWhiteColor,
  },
  placeholderText: {
    color: '#9ca3af',
  },
  dropdownIcon: {
    width: moderateScale(10),
    height: moderateScale(10),
    tintColor: '#6B7280',
  },
  helperText: {
    color: '#6b7280',
    fontSize: 12,
    fontFamily: Fonts.regular,
    marginTop: 6,
  },
  pickerContainer: {
    backgroundColor: '#1B2438',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#293346',
    marginTop: -16,
    marginBottom: 20,
    overflow: 'hidden',
  },
  pickerOption: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#293346',
  },
  pickerOptionSelected: {
    backgroundColor: '#22c55e20',
  },
  pickerOptionText: {
    color: colors.commonWhiteColor,
    fontSize: 14,
    fontFamily: Fonts.regular,
  },
  pickerOptionTextSelected: {
    color: '#22c55e',
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
    gap: Platform.OS === 'android' ? 12 : 16,
    paddingTop: Platform.OS === 'android' ? 16 : 0,
    paddingBottom: Platform.OS === 'android' ? 8 : 0,
  },
  backButton: {
    width: Platform.OS === 'android' ? 50 : 52,
    height: Platform.OS === 'android' ? 50 : 52,
    backgroundColor: '#374151',
    borderRadius: Platform.OS === 'android' ? 10 : 12,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      android: {
        elevation: 2,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
    }),
  },
  backIcon: {
    color: '#B7C1CC',
    fontSize: 24,
    fontWeight: '600',
  },
  backIconImage: {
    width: Platform.OS === 'android' ? 16 : 14,
    height: Platform.OS === 'android' ? 16 : 14,
    tintColor: '#FFFFFF',
  },
  nextButton: {
   width:120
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
  
  // Terms & Conditions Styles
  termsContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    marginBottom: 20,
    maxHeight: 400,
    minHeight: 300,
  },
  termsScrollView: {
    flex: 1,
  },
  termsText: {
    fontSize: 14,
    lineHeight: 22,
    fontFamily: Fonts.regular,
    color: '#9ca3af',
    marginBottom: 16,
  },
  termsHeading: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Fonts.semiBold,
    color: '#9ca3af',
    marginTop: 12,
    marginBottom: 8,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 8,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.commonWhiteColor,
  },
  checkboxChecked: {
    backgroundColor: colors.commonWhiteColor,
    borderColor: colors.commonWhiteColor,
  },
  checkmark: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#000000',
  },
  checkboxLabel: {
    fontSize: 15,
    fontFamily: Fonts.regular,
    color: colors.commonWhiteColor,
    flex: 1,
  },
});

