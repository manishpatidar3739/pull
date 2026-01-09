import { StyleSheet } from 'react-native';
import { Fonts } from '../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../utils/scale';

export const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    width: '100%',
    maxHeight: '80%',
    backgroundColor: '#121826',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(16),
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: moderateScale(18),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  clearAllText: {
    color: '#EF4444',
    fontSize: moderateScale(14),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  content: {
    flexDirection: 'row',
    minHeight: verticalScale(350),
    maxHeight: verticalScale(450),
  },
  sidebar: {
    width: '40%',
    backgroundColor: '#121826',
    borderRightWidth: 1,
    borderRightColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: verticalScale(12),
  },
  sidebarItem: {
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(16),
    backgroundColor: '#364154',
  },
  sidebarItemActive: {
    backgroundColor: '#121826',
  },
  sidebarText: {
    color: '#B0BAC9',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  sidebarTextActive: {
    color: '#ffffff',
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  rightContent: {
    flex: 1,
    backgroundColor: '#121826',
  },
  categoryList: {
    flex: 1,
    paddingVertical: verticalScale(8),
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(12),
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
  categoryText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    flex: 1,
    textTransform: 'capitalize'
  },
  placeholderContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(20),
  },
  placeholderText: {
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(20),
    gap: scale(12),
    alignItems: 'center',
  },
  closeButton: {
    flex: 1,
    borderRadius: moderateScale(25),
    borderWidth: 1,
    borderColor: '#4B5563',
    backgroundColor: '#121826',
    alignItems: 'center',
    justifyContent: 'center',
    height: verticalScale(40),
  },
  closeButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(13),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  applyButton: {
    flex: 1,
    height: verticalScale(40),
    borderRadius: moderateScale(25),
    overflow: 'hidden',
  },
  applyButtonInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyButtonText: {
    color: '#111111',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: moderateScale(13),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
});


