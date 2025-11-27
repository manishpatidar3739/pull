import { StyleSheet, Platform, StatusBar } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(30),
    paddingBottom: verticalScale(40),
    alignItems:'center',
    justifyContent:'center',
    height:'100%'
  },
  buttonContainer: {
    alignItems: 'center',
    marginBottom: verticalScale(30),
  },
  pullOfDayButton: {
    paddingHorizontal: scale(24),
    paddingVertical: verticalScale(8),
    backgroundColor: '#2560EA',
    borderRadius: moderateScale(20),
    borderWidth:1,
    borderColor:'#908DE5'
  },
  pullOfDayButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(11),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  pollCard: {
    backgroundColor: '#111111',
    borderRadius: moderateScale(16),
    padding: scale(20),
    borderWidth:1,
    borderColor:'#364154'
  },
  pollHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(20),
  },
  avatarContainer: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: '#2D3135',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: moderateScale(18),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  favoriteButton: {
    padding: scale(4),
  },
  starIcon: {
    width: scale(24),
    height: scale(24),
  },
  question: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.medium,
    fontWeight: '500',
    lineHeight: moderateScale(20),
    marginBottom: verticalScale(20),
    textAlign: 'center',
  },
  optionsContainer: {
    marginBottom: verticalScale(20),
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(14),
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#3A4A5C',
    borderRadius: moderateScale(12),
    marginBottom: verticalScale(12),
  },
  optionButtonSelected: {
    borderColor: '#4A7FDF',
    backgroundColor: 'rgba(74, 127, 223, 0.1)',
  },
  radioButton: {
    width: scale(20),
    height: scale(20),
    borderRadius: scale(10),
    borderWidth: 2,
    borderColor: '#ffffff',
    marginRight: scale(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonInner: {
    width: scale(10),
    height: scale(10),
    borderRadius: scale(5),
    backgroundColor: '#4A7FDF',
  },
  optionText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    flex: 1,
  },
  pollFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(4),
  },
  statIcon: {
    fontSize: moderateScale(16),
  },
  statText: {
    color: '#B0BAC9',
    fontSize: moderateScale(13),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  lockIcon: {
    fontSize: moderateScale(12),
    marginLeft: scale(2),
  },
  menuButton: {
    padding: scale(4),
  },
  menuIcon: {
    color: '#B0BAC9',
    fontSize: moderateScale(20),
    fontFamily: Fonts.bold,
    fontWeight: '700',
  },
});

