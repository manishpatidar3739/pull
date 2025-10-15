import { StyleSheet, Platform, StatusBar } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale } from '../../../../utils/scale';

export const styles = StyleSheet.create({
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'transparent',
  },
  menuButton: {
    padding: 8,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    width: 24,
    height: 24,
    tintColor: '#ffffff',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  headerSpacer: {
    width: 40,
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subtitle: {
    color: '#9ca3af',
    fontSize: 16,
    fontFamily: Fonts.regular,
  },
});

