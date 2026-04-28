import { StyleSheet, Platform, StatusBar } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

export const styles = StyleSheet.create({
  // Header Styles (Same as Contact Us)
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
  menuButton: {
    padding: scale(8),
    width: scale(40),
    height: scale(40),
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  menuIcon: {
    width: scale(24),
    height: scale(24),
    tintColor: '#B7C1CC',
    resizeMode: 'contain',
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
  },

  // Profile Section
  profileSection: {
    alignItems: 'center',
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(25),
    paddingBottom: 15
  },
  avatarGradient: {
    width: scale(77),
    height: scale(77),
    borderRadius: scale(40),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(16),
  },
  avatarInner: {
    width: scale(74),
    height: scale(74),
    borderRadius: scale(37),
    backgroundColor: '#364154',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: moderateScale(32),
    fontFamily: Fonts.bold,
    fontWeight: '700',
  },


  username: {
    color: '#ffffff',
    fontSize: moderateScale(20),
    fontFamily: Fonts.bold,
    fontWeight: '700',
    marginBottom: verticalScale(4),
  },
  fullName: {
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    marginBottom: verticalScale(20),
  },

  // Stats Section
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    backgroundColor: '#031024',
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: '#1e2d3d',
    paddingVertical: verticalScale(16),
    marginBottom: verticalScale(20),
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  // FlatList Styles
  flatListContent: {
    paddingBottom: verticalScale(20),
  },
  statValue: {
    color: '#4CAF50',
    fontSize: moderateScale(18),
    fontFamily: Fonts.bold,
    fontWeight: '700',
    marginBottom: verticalScale(4),
  },
  statLabel: {
    color: '#FFFFFF',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: scale(30),
    backgroundColor: '#1e2d3d',
  },

  // Action Buttons
  actionsContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: scale(12),
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#364154',
    borderRadius: moderateScale(4),
    width: moderateScale(155),
    height: moderateScale(38),
    alignItems: 'center',
    justifyContent: 'center',
    // borderWidth: 1,
    borderColor: '#677489',
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(13),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },

  // Your Pulls Header
  pullsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(16),
    paddingBottom: scale(10),
    paddingTop: verticalScale(20)
  },
  pullsHeaderText: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  // Search Container
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(16),
    paddingBottom: scale(16),
    gap: scale(12),
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#202A3A',
    borderRadius: moderateScale(25),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
  },
  searchIcon: {
    width: scale(18),
    height: scale(18),
    tintColor: '#9ca3af',
    marginRight: scale(10),
    resizeMode: 'contain',
  },
  searchInput: {
    flex: 1,
    color: '#677489',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  clearButton: {
    padding: scale(4),
  },
  clearButtonCircle: {
    width: scale(18),
    height: scale(18),
    borderRadius: scale(9),
    backgroundColor: 'rgba(156, 163, 175, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#9ca3af',
    fontSize: moderateScale(10),
    fontWeight: 'bold',
  },
  filterButton: {
    width: scale(35),
    height: scale(35),
    borderRadius: scale(22),
    backgroundColor: '#202A3A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterIconImage: {
    width: scale(15),
    height: scale(15),
    resizeMode: 'contain',
  },

  // Card Wrapper (Container for timestamp + card)
  cardWrapper: {
    marginBottom: verticalScale(12),
    paddingHorizontal: scale(16),
  },

  // Timestamp (Outside the card)
  timestamp: {
    color: '#8e9aaf',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    marginBottom: verticalScale(6),
    paddingHorizontal: scale(2),
  },

  // Card Styles (Same as Pull of the Day)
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
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: verticalScale(60),
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(40),
  },
  emptyText: {
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    textAlign: 'center',
  },
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
});

