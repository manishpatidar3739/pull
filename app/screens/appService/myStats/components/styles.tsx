import { StyleSheet, Platform, StatusBar } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';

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
  backButton: {
    padding: 8,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    width: Platform.OS === 'android' ? 18 : 16,
    height: Platform.OS === 'android' ? 18 : 16,
    tintColor: '#ffffff',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: Platform.OS === 'android' ? 18 : 16,
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  infoButton: {
    padding: 8,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoIconText: {
    color: '#ffffff',
    fontSize: 14,
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: '#020A18',
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingBottom: 12,
    alignItems: 'center',
    position: 'relative',
  },
  tabText: {
    color: '#6b7280',
    fontSize: Platform.OS === 'android' ? 15 : 14,
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#22c55e',
    fontWeight: '600',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -2,
    left: -20,
    right: -20,
    height: 2,
    backgroundColor: '#22c55e',
    borderRadius: 0,
  },
  tabBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 24 : 28,
    paddingBottom: Platform.OS === 'android' ? 32 : 40,
  },
  statsContainer: {
    gap: 20,
  },
  statCard: {
    backgroundColor: '#01112A',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  iconCircle: {
    width: Platform.OS === 'android' ? 56 : 52,
    height: Platform.OS === 'android' ? 56 : 52,
    borderRadius: Platform.OS === 'android' ? 28 : 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Platform.OS === 'android' ? 16 : 20,
  },
  iconCircleBlue: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  iconCircleGreen: {
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.3)',
  },
  iconCircleRed: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  iconCircleYellow: {
    backgroundColor: 'rgba(251, 191, 36, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.3)',
  },
  statIcon: {
    width: Platform.OS === 'android' ? 32 : 30,
    height: Platform.OS === 'android' ? 32 : 30,
    resizeMode: 'contain',
  },
  statNumber: {
    color: '#ffffff',
    fontSize: 24,
    fontFamily: Fonts.bold,
    fontWeight: '700',
    marginBottom: Platform.OS === 'android' ? 8 : 10,
  },
  statLabel: {
    color: '#e5e7eb',
    fontSize: 15,
    fontFamily: Fonts.medium,
    fontWeight: '500',
    textAlign: 'center',
  },
});

