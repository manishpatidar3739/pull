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
  placeholder: {
    width: scale(40),
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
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
    fontSize: moderateScale(13),
    fontFamily: Fonts.medium,
    fontWeight: '500',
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
    flexWrap: 'wrap',
    gap: scale(12),
    rowGap: verticalScale(8),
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
  sharesText: {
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
    marginTop: verticalScale(4),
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
    textTransform: 'capitalize',
  },

  // Empty State
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(32),
  },
  emptyIcon: {
    width: scale(64),
    height: scale(64),
    tintColor: '#4a5a6a',
    marginBottom: verticalScale(16),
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
  footerLoader: {
    paddingVertical: verticalScale(16),
    alignItems: 'center',
  },
});

