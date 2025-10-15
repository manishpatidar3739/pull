import { StyleSheet, Platform, StatusBar, Dimensions } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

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
    marginBottom: verticalScale(20),
  },
  label: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    marginBottom: verticalScale(10),
  },
  input: {
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(12),
    paddingHorizontal: scale(16),
    paddingVertical: moderateScale(12),
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    borderWidth: 1,
    borderColor: '#2a3a4c',
  },
  messageInput: {
    height: verticalScale(140),
    paddingTop: verticalScale(16),
  },

  // Select Button Styles
  selectButton: {
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(12),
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
    width: moderateScale(10),
    height: moderateScale(10),
    tintColor: '#6B7280',
  },

  // Send Button Styles
  sendButtonWrapper: {
    marginTop: verticalScale(12),
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(20),
  },
  pickerContainer: {
    width: width * 0.90,
    maxWidth: 400,
    paddingBottom:20,
    backgroundColor: '#1B2438',
    borderRadius: moderateScale(10),
    overflow: 'hidden',
    maxHeight: verticalScale(450),
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  pickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(18),
    borderBottomWidth: 1,
    borderBottomColor: '#2a3a4c',
  },
  pickerTitle: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  pickerCloseText: {
    color: '#9ca3af',
    fontSize: moderateScale(20),
    fontWeight: '300',
  },
  pickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(16),
    borderBottomWidth: 1,
    borderBottomColor: '#2a3a4c',
    backgroundColor: 'transparent',
  },
  pickerItemSelected: {
    backgroundColor: '#0f3d2a',
  },
  pickerItemLast: {
    borderBottomWidth: 0,
  },
  pickerItemText: {
    color: '#ffffff',
    fontSize: moderateScale(13),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  pickerItemTextSelected: {
    color: '#84CC16',
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
});

