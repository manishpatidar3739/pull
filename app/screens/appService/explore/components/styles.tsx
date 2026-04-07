import { StyleSheet, Platform, StatusBar, Dimensions } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

const { width } = Dimensions.get('window');

// Calculate responsive card dimensions
const horizontalPadding = 20;
const cardGap = 16;
const cardWidth = (width - (horizontalPadding * 2) - cardGap) / 2;
const cardHeight = verticalScale(150);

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
  menuButton: {
    padding: scale(8),
    width: scale(40),
    height: scale(40),
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  menuIcon: {
    width: scale(24),
    height: scale(24),
    tintColor: '#ffffff',
    resizeMode: 'contain',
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
  searchButton: {
    padding: scale(8),
    width: scale(40),
    height: scale(40),
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchIcon: {
    width: verticalScale(22),
    height: verticalScale(22),
    tintColor: '#97A3B6',
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
  },

  // Content Styles
  flatListContent: {
    paddingHorizontal: horizontalPadding,
    paddingTop: verticalScale(20),
    paddingBottom: Platform.OS === 'ios' ? verticalScale(20) : verticalScale(20),
  },
  flatListContentEmpty: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },

  // Empty State Styles
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(40),
    paddingVertical: verticalScale(60),
  },
  emptyIcon: {
    fontSize: moderateScale(64),
    marginBottom: verticalScale(20),
  },
  emptyTitle: {
    color: '#ffffff',
    fontSize: moderateScale(20),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: verticalScale(10),
  },
  emptyMessage: {
    color: '#9ca3af',
    fontSize: moderateScale(15),
    fontFamily: Fonts.regular,
    textAlign: 'center',
    lineHeight: moderateScale(22),
  },
  emptyText: {
    color: '#9ca3af',
    fontSize: moderateScale(16),
    fontFamily: Fonts.regular,
    marginTop: verticalScale(16),
  },

  // Error State Styles
  errorIcon: {
    fontSize: moderateScale(64),
    marginBottom: verticalScale(20),
  },
  errorTitle: {
    color: '#ffffff',
    fontSize: moderateScale(20),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: verticalScale(10),
  },
  errorMessage: {
    color: '#9ca3af',
    fontSize: moderateScale(15),
    fontFamily: Fonts.regular,
    textAlign: 'center',
    lineHeight: moderateScale(22),
    marginBottom: verticalScale(24),
  },
  retryButton: {
    backgroundColor: '#84CC16',
    paddingHorizontal: moderateScale(32),
    paddingVertical: verticalScale(14),
    borderRadius: moderateScale(12),
    ...Platform.select({
      ios: {
        shadowColor: '#84CC16',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },

  // Category Card Styles
  categoryCard: {
    width: cardWidth,
    height: cardHeight,
    marginBottom: verticalScale(16),
    borderRadius: moderateScale(16),
    backgroundColor: '#111E32',
    paddingVertical: verticalScale(24),
    paddingHorizontal: moderateScale(16),
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  categoryCardLeft: {
    marginRight: cardGap / 2,
  },
  categoryCardRight: {
    marginLeft: cardGap / 2,
  },

  // Category Icon Circle
  categoryIconCircle: {
    width: moderateScale(72),
    height: moderateScale(72),
    borderRadius: moderateScale(36),
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: verticalScale(12),
    borderWidth: 1,
    borderColor: '#ffffff',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  categoryIcon: {
    width: moderateScale(72),
    height: moderateScale(72),
    borderRadius: moderateScale(36),
    resizeMode: 'cover',
  },
  fallbackLetter: {
    color: '#0B8DE9', // Using a blue from the gradient for the letter
    fontSize: moderateScale(32),
    fontFamily: Fonts.bold,
    fontWeight: '700',
  },

  // Category Info
  categoryInfo: {
    alignItems: 'center',
    width: '100%',
  },
  categoryTitle: {
    color: '#ffffff',
    fontSize: moderateScale(13),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: verticalScale(6),
    textTransform: 'capitalize',
    lineHeight: Platform.OS === 'android' ? moderateScale(20) : moderateScale(19),
  },
  categoryPullCount: {
    color: '#9ca3af',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    textAlign: 'center',
  },
});

