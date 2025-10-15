import { StyleSheet, Dimensions } from 'react-native';
import { colors } from '../../../../theme/colors';
import { Fonts } from '../../../../theme/Fonts';

const { height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  
  // Progress Bar - Match BasicInformation
  progressContainer: {
    flexDirection: 'row',
    marginBottom: 32,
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
  },
  
  // Title - Match BasicInformation
  title: {
    fontSize: 30,
    fontWeight: '700',
    fontFamily: Fonts.bold,
    color: colors.commonWhiteColor,
    marginBottom: 24,
    letterSpacing: -0.5,
  },
  
  // Terms Content
  termsContainer: {
    flex: 1,
    backgroundColor: '#1B2438',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#293346',
    padding: 16,
    marginBottom: 20,
    maxHeight: height * 0.5,
    minHeight: 300,
  },
  termsScrollView: {
    flex: 1,
  },
  termsText: {
    fontSize: 14,
    lineHeight: 22,
    fontFamily: Fonts.regular,
    color: colors.commonWhiteColor,
    marginBottom: 16,
  },
  termsHeading: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Fonts.semiBold,
    color: colors.commonWhiteColor,
    marginTop: 12,
    marginBottom: 8,
  },
  
  // Checkbox
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: colors.commonWhiteColor,
    borderRadius: 4,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    backgroundColor: colors.commonWhiteColor,
    borderColor: colors.commonWhiteColor,
  },
  checkmark: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#003565',
  },
  checkboxLabel: {
    fontSize: 15,
    fontFamily: Fonts.regular,
    color: colors.commonWhiteColor,
    flex: 1,
  },
  
  // Buttons - Match BasicInformation
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
    gap: 16,
  },
  backButton: {
    width: 52,
    height: 52,
    backgroundColor: '#2d3e52',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: '#B7C1CC',
    fontSize: 24,
    fontWeight: '600',
  },
  acceptButton: {
    flex: 1,
  },
});

