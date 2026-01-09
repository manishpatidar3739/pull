import { StyleSheet, Platform, StatusBar, Dimensions } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

const { width } = Dimensions.get('window');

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
  filterButton: {
    padding: scale(8),
    width: scale(40),
    height: scale(40),
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  filterIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#B7C1CC',
    resizeMode: 'contain',
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
  },

  // Section Header (SEPTEMBER 2025)
  sectionHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(16),
    paddingHorizontal: scale(16),
  },
  sectionHeaderLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#3a4a5c',
  },
  sectionHeaderText: {
    color: '#8e9aaf',
    fontSize: moderateScale(11),
    fontFamily: Fonts.medium,
    fontWeight: '500',
    marginHorizontal: scale(12),
    letterSpacing: 1,
  },

  // FlatList Styles
  flatListContent: {
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(16),
  },
  flatListContentEmpty: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Card Wrapper (Container for timestamp + card)
  cardWrapper: {
    marginBottom: verticalScale(12),
  },

  // Timestamp (Outside the card)
  timestamp: {
    color: '#8e9aaf',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    marginBottom: verticalScale(6),
    paddingHorizontal: scale(2),
  },

  // Card Styles
  card: {
    backgroundColor: '#364154',
    borderRadius: moderateScale(8),
    overflow: 'hidden',
  },
  cardContent: {
    padding: scale(10),
  },

  // Question Row
  questionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: verticalScale(16),
  },
  questionText: {
    flex: 1,
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.medium,
    fontWeight: '500',
    lineHeight: moderateScale(24),
    marginRight: scale(12),
  },
  starButton: {
    padding: scale(4),
  },
  starIcon: {
    width: scale(24),
    height: scale(24),
    resizeMode: 'contain',
  },

  // Footer
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(20),
  },
  votesText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  commentsText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  lightText: {
    color: '#9ca3af',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#677489',
    borderRadius: moderateScale(12),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(5),
    marginLeft: 'auto',
  },
  categoryIcon: {
    fontSize: moderateScale(12),
    marginRight: scale(4),
  },
  categoryText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.medium,
    fontWeight: '500',
    textTransform: 'capitalize'
  },

  // Empty State
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(32),
  },
  emptyText: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    marginBottom: verticalScale(8),
    textAlign: 'center',
  },
  emptySubtext: {
    color: '#8e9aaf',
    fontSize: moderateScale(13),
    fontFamily: Fonts.regular,
    textAlign: 'center',
    lineHeight: moderateScale(20),
  },
});

