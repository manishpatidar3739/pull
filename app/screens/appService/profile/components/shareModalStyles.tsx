import { StyleSheet, Platform, StatusBar } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

export const shareModalStyles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    width: '100%',
    maxHeight: '70%',
    backgroundColor: '#131926',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
  },
  searchContainer: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(16),
  },
  searchBar: {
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
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  contactsContainer: {
    paddingTop: verticalScale(16),
    paddingHorizontal: scale(20),
    maxHeight: verticalScale(320),
  },
  contactsGrid: {
    paddingBottom: verticalScale(10),
  },
  contactItem: {
    width: '33.33%',
    alignItems: 'center',
    marginBottom: verticalScale(20),
    paddingHorizontal: scale(8),
  },
  contactAvatar: {
    width: scale(55),
    height: scale(55),
    borderRadius: scale(32),
    backgroundColor: '#3a4a5c',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(8),
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  contactAvatarImage: {
    width: scale(64),
    height: scale(64),
    borderRadius: scale(32),
  },
  contactName: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '500',
    textAlign: 'center',
  },
  actionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(16),
    justifyContent: 'space-around',
    backgroundColor:'#202A3A',
    paddingBottom:verticalScale(30)
  },
  actionItem: {
    alignItems: 'center',
    paddingHorizontal: scale(8),
  },
  actionButton: {
    width: scale(56),
    height: scale(56),
    borderRadius: scale(28),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(8),
  },
  actionIcon: {
    width: scale(40),
    height: scale(40),
    resizeMode: 'contain',
  },
  actionLabel: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    textAlign: 'center',
  },
  emptyContainer: {
    paddingVertical: verticalScale(40),
    alignItems: 'center',
  },
  emptyText: {
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
});


