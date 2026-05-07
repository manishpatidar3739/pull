import { StyleSheet, Platform, StatusBar, Dimensions } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { colors } from '../../../../theme/colors';

const { width } = Dimensions.get('window');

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
    marginBottom: verticalScale(24),
  },
  label: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    marginBottom: verticalScale(12),
  },
  requiredStar: {
    color: colors.gradientEnd,
    fontSize: moderateScale(14),
  },
  input: {
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(16),
    paddingVertical: moderateScale(12),
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    borderWidth: 1,
    borderColor: '#2a3a4c',
  },
  inputError: {
    borderColor: '#EF4444',
  },
  errorText: {
    color: '#EF4444',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    marginTop: verticalScale(6),
  },
  questionInput: {
    minHeight: verticalScale(100),
    paddingTop: verticalScale(16),
    textAlignVertical: 'top',
  },

  // Poll Options Styles
  optionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: verticalScale(12),
  },
  optionNumber: {
    color: '#ffffff',
    fontSize: moderateScale(13),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    borderRadius: 20,
  },
  optionNumberView: {
    alignItems: 'center',
    justifyContent: 'center',
    width: scale(28),
    height: scale(28),
    borderRadius: scale(20),
    backgroundColor: '#364154',
    marginRight: scale(12),
    marginTop: verticalScale(8),
  },
  optionInput: {
    flex: 1,
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(16),
    paddingVertical: moderateScale(12),
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    borderWidth: 1,
    borderColor: '#2a3a4c',
    minHeight: verticalScale(42),
    maxHeight: verticalScale(100),
    paddingTop: Platform.OS === 'ios' ? verticalScale(12) : verticalScale(8),
  },
  addOptionButton: {
    marginTop: verticalScale(8),
  },
  addOptionText: {
    color: colors.greenAccent,
    fontSize: moderateScale(14),
    fontFamily: Fonts.medium,
    // fontWeight: '500',
  },

  // Select Button Styles
  selectButton: {
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(16),
    paddingVertical: moderateScale(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#2a3a4c',
  },
  selectText: {
    color: '#6B7280',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  selectTextSelected: {
    color: '#ffffff',
  },
  selectArrowIcon: {
    width: moderateScale(11),
    height: moderateScale(11),
    tintColor: '#6B7280',
    transform: [{ rotate: '90deg' }],
  },

  // Category Chips Styles
  categoryChipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: verticalScale(12),
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#010B1D',
    borderRadius: moderateScale(16),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    borderWidth: 1,
    borderColor: '#677489',
    marginRight: scale(8),
    marginBottom: verticalScale(8),
  },
  categoryChipText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '300',
    marginRight: scale(8),
    textTransform: 'capitalize'
  },
  categoryChipCloseButton: {
    marginLeft: scale(4),
  },
  categoryChipCloseIconContainer: {
    width: scale(18),
    height: scale(18),
    borderRadius: scale(9),
    backgroundColor: '#2a3a4c',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryChipCloseIcon: {
    color: '#ffffff',
    fontSize: moderateScale(10),
    fontWeight: '600',
    lineHeight: moderateScale(10),
  },

  // Visibility Card Styles
  visibilityCard: {
    flexDirection: 'row',
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(12),
    padding: scale(10),
    marginBottom: verticalScale(12),
    borderWidth: 1,
    borderColor: '#2a3a4c',
    alignItems: 'center',

  },
  visibilityCardSelected: {
    borderColor: colors.greenAccent,
    borderWidth: 2,
    backgroundColor: '#0C160E',
  },
  visibilityIconContainer: {
    marginRight: scale(12),
    marginTop: scale(2),
  },
  visibilityIcon: {
    fontSize: moderateScale(24),
  },
  visibilityIconImage: {
    width: scale(18),
    height: scale(18),
    tintColor: '#ffffff',
  },
  visibilityContent: {
    flex: 1,
  },
  visibilityTitle: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    marginBottom: verticalScale(4),
  },
  visibilityDescription: {
    color: '#9ca3af',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    lineHeight: moderateScale(18),
  },

  // Submit Button Styles
  submitButtonWrapper: {
    marginTop: verticalScale(12),
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(20),
  },
  pickerContainer: {
    width: width * 0.75,
    maxWidth: 340,
    backgroundColor: '#111A2D',
    borderRadius: moderateScale(16),
    overflow: 'hidden',
    paddingVertical: verticalScale(12),
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  pickerTitle: {
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(12),
  },
  pickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(18),
    paddingHorizontal: scale(20),
  },
  checkbox: {
    width: scale(20),
    height: scale(20),
    borderRadius: moderateScale(4),
    borderWidth: 2,
    borderColor: '#6B7280',
    marginRight: scale(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  pickerItemWithBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#677489',
  },
  pickerItemText: {
    color: '#ffffff',
    fontSize: moderateScale(13),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    flex: 1,
  },
  // Swipe Actions Styles
  swipeActionsContainer: {
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'flex-end',
    marginVertical: verticalScale(4),
    paddingRight: scale(8),
  },
  swipeActionButton: {
    width: scale(28),
    height: scale(28),
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: scale(3),
    borderRadius: moderateScale(44),
  },
  swipeActionUp: {
    backgroundColor: '#1C2739',
  },
  swipeActionDown: {
    backgroundColor: '#1C2739',
  },
  swipeActionDelete: {
    backgroundColor: '#EF4444',
  },
  swipeActionDisabled: {
    opacity: 0.4,
  },
  swipeActionIcon: {
    width: scale(14),
    height: scale(14),
    tintColor: '#ffffff',
  },
  swipeActionIconDisabled: {
    opacity: 0.5,
  },

  // Vote Settings Styles
  voteSettingsContainer: {
    marginBottom: verticalScale(24),
  },
  voteSettingsHeader: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    marginBottom: verticalScale(16),
  },
  voteSettingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(12),
    padding: scale(16),
    marginBottom: verticalScale(12),
    borderWidth: 1,
    borderColor: '#2a3a4c',
  },
  voteSettingRow2: {
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(12),
    padding: scale(16),
    marginTop: verticalScale(12),
    borderWidth: 1,
    borderColor: '#2a3a4c',
  },
  voteSettingMain: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  voteSettingInfo: {
    flex: 1,
    marginRight: scale(16),
  },
  voteSettingTitle: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.medium,
    fontWeight: '500',
    marginBottom: verticalScale(4),
  },
  voteSettingDescription: {
    color: '#9ca3af',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    lineHeight: moderateScale(18),
  },
  possibleAnswersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  possibleAnswersLabel: {
    color: '#ffffff',
    fontSize: moderateScale(13),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  possibleAnswersDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1D2537',
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
    borderWidth: 1,
    borderColor: '#475569',
    minWidth: scale(120),
    justifyContent: 'space-between',
  },
  dropdownText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
  },
  dropdownIcon: {
    width: scale(10),
    height: scale(10),
    tintColor: '#94A3B8',
    marginLeft: scale(8),
    transform: [{ rotate: '90deg' }],
  },
});

