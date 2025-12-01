import { StyleSheet, Platform, StatusBar } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

export const styles = StyleSheet.create({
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
    width: scale(24),
    height: scale(24),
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
    paddingBottom: verticalScale(30),
  },

  // Avatar Section
  avatarSection: {
    alignItems: 'center',
    marginTop: verticalScale(24),
    marginBottom: verticalScale(32),
  },
  avatarGradient: {
    width: scale(85),
    height: scale(85),
    borderRadius: scale(50),
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInner: {
    width: scale(80),
    height: scale(80),
    borderRadius: scale(47),
    backgroundColor: '#6B7280',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: moderateScale(25),
    fontFamily: Fonts.bold,
    fontWeight: '700',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: '48%',
    transform: [{ translateX: scale(35) }],
  },
  cameraIconContainer: {
    borderRadius: scale(18),
    backgroundColor: '#4B5563',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraIconImage: {
    width: scale(30),
    height: scale(30),
  },

  // Form Fields
  fieldContainer: {
    marginBottom: verticalScale(20),
  },
  fieldLabel: {
    color: '#9ca3af',
    fontSize: moderateScale(13),
    fontFamily: Fonts.regular,
    fontWeight: '500',
    marginBottom: verticalScale(8),
  },
  inputError: {
    borderColor: '#EF4444',
    borderWidth: 1,
  },
  errorText: {
    color: '#EF4444',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    marginTop: verticalScale(6),
    paddingLeft: scale(4),
  },

  // Text Input
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(14),
    borderWidth: 1,
    borderColor: '#3a4a5c',
  },
  inputIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#9ca3af',
    marginRight: scale(12),
    resizeMode: 'contain',
  },
  textInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },

  // Date Picker
  datePickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(14),
    borderWidth: 1,
    borderColor: '#3a4a5c',
  },
  dateIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#9ca3af',
    marginRight: scale(12),
    resizeMode: 'contain',
  },
  dateText: {
    flex: 1,
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  helperText: {
    color: '#6B7280',
    fontSize: moderateScale(11),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    marginTop: verticalScale(6),
  },

  // Gender Picker
  genderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(14),
    borderWidth: 1,
    borderColor: '#3a4a5c',
  },
  genderIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#9ca3af',
    marginRight: scale(12),
    resizeMode: 'contain',
  },
  genderText: {
    flex: 1,
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  dropdownIcon: {
    width: moderateScale(10),
    height: moderateScale(10),
    tintColor: '#6B7280',
  },

  // Bio
  bioContainer: {
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: '#3a4a5c',
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(12),
    paddingBottom: verticalScale(8),
  },
  bioInput: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    minHeight: verticalScale(100),
    textAlignVertical: 'top',
  },
  bioCounter: {
    color: '#22c55e',
    fontSize: moderateScale(11),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    textAlign: 'right',
    marginTop: verticalScale(4),
  },

  // Location
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(12),
  },
  locationDisplayContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    borderWidth: 1,
    borderColor: '#3a4a5c',
  },
  locationIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#9ca3af',
    marginRight: scale(12),
    resizeMode: 'contain',
  },
  locationText: {
    flex: 1,
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  locationPlaceholder: {
    color: '#6B7280',
  },
  setLocationButton: {
    backgroundColor: '#364154',
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(16),
    height: verticalScale(30),
    alignItems:'center',
    justifyContent:'center'
  },
  setLocationText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },

  // Privacy Settings
  privacyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(16),
    borderWidth: 1,
    borderColor: '#3a4a5c',
  },
  privacyInfo: {
    flex: 1,
    marginRight: scale(16),
  },
  privacyTitle: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.medium,
    fontWeight: '500',
    marginBottom: verticalScale(4),
  },
  privacySubtitle: {
    color: '#97A3B6',
    fontSize: moderateScale(11),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },

  // Save Button
  saveButtonContainer: {
    marginTop: verticalScale(24),
    marginBottom: verticalScale(20),
  },

  // Gender Picker Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(20),
  },
  genderPickerContainer: {
    width: '100%',
    maxWidth: scale(350),
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(16),
  },
  genderPickerTitle: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(12),
  },
  genderDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: verticalScale(8),
  },
  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(14),
  },
  genderOptionText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  genderOptionTextSelected: {
    color: '#22c55e',
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  genderCheckmark: {
    width: scale(20),
    height: scale(20),
    borderRadius: scale(10),
    backgroundColor: '#22c55e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  genderCheckmarkText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
});

