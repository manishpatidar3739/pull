import { StyleSheet, Platform, StatusBar, Dimensions } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { DimensionsScale } from '../../../../theme/Dimensions';

const { width } = Dimensions.get('window');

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
  headerAvatarImage: {
    width: '100%',
    height: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(16),
    // paddingVertical: verticalScale(12),
    backgroundColor: 'transparent',
    height: scale(64),
  },
  headerActionsMode: {
    justifyContent: 'flex-start',
    paddingHorizontal: scale(8),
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
  headerProfileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: scale(12),
  },
  headerAvatar: {
    width: scale(45),
    height: scale(45),
    borderRadius: scale(23),
    backgroundColor: '#364154',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
    flexShrink: 0,
  },
  headerAvatarSquare: {
    width: scale(41),
    height: scale(41),
    borderRadius: 8,
    backgroundColor: '#364154',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerAvatarGradientSquare: {
    width: scale(45),
    height: scale(45),
    borderRadius: 9,
    padding: scale(2),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
    flexShrink: 0,
  },
  groupIconContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#364154',
  },
  groupIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#ffffff',
  },
  headerAvatarCommunity: {
    width: scale(45),
    height: scale(45),
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
    flexShrink: 0,
  },
  communityIconBackground: {
    width: scale(45),
    height: scale(45),
    position: 'absolute',
  },
  houseShapeContainer: {
    width: scale(38),
    height: scale(38),
    overflow: 'hidden',
    marginTop: verticalScale(6),
    position: 'relative',
    backgroundColor: 'transparent',
  },
  housePhotoWrapper: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
  },
  houseCornerBlocker: {
    position: 'absolute',
    width: '50%',
    height: '50%',
    backgroundColor: '#0E2A42', // Match header gradient start
    transform: [{ rotate: '45deg' }],
  },
  houseCornerLeft: {
    top: scale(-12),
    left: scale(-12),
  },
  houseCornerRight: {
    top: scale(-12),
    right: scale(-12),
  },
  houseAvatarImage: {
    width: moderateScale(28),
    height: moderateScale(28),
    top: verticalScale(6),
  },
  headerAvatarText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    textAlign: 'center',
  },
  headerInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  headerName: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    marginBottom: verticalScale(2),
    lineHeight: moderateScale(20),
  },
  headerStatus: {
    color: '#9ca3af',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    lineHeight: moderateScale(16),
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
  },
  headerBorder: {
    height: 1,
    backgroundColor: '#3a4a5c',
  },
  messagesContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  messagesList: {
    // paddingHorizontal: scale(16),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(20),
  },
  emptyMessagesList: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: verticalScale(60),
  },
  emptyMessagesContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(40),
  },
  emptyMessagesText: {
    color: '#9ca3af',
    fontSize: moderateScale(16),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    marginBottom: verticalScale(8),
  },
  emptyMessagesSubtext: {
    color: '#677489',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  messageItem: {
    marginBottom: verticalScale(16),
    paddingHorizontal: verticalScale(16),
    paddingVertical: verticalScale(4),
  },
  messageItemSelected: {
    backgroundColor: "#364154", // Light blue highlight
    width: '100%'
  },
  // Snapchat-style: grouped message (consecutive from same sender) — no top gap, stripe continues
  messageItemGrouped: {
    marginBottom: verticalScale(12), // Gap after the last message in a group
    marginTop: 0,
    paddingTop: 0,
  },
  messageBubbleGrouped: {
    marginTop: 0,
  },
  messageItemFollowedByGroup: {
    marginBottom: 0,
    paddingBottom: 0,
  },
  messageLeft: {
    alignItems: 'flex-start',
  },
  messageRight: {
    alignItems: 'flex-end',
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(4),
    paddingHorizontal: scale(4),
    width: '100%',
  },
  senderName: {
    fontSize: moderateScale(12),
    fontFamily: Fonts.medium,
    fontWeight: '500',
    right: verticalScale(5)
  },
  senderNameLeft: {
    color: '#84CC16', // Green for EMILY
  },
  senderNameRight: {
    color: '#0B8DE9', // Blue for ME
  },
  messageBubble: {
    maxWidth: width * 0.85,
    paddingLeft: scale(12),
    paddingRight: scale(16),
    paddingVertical: verticalScale(8),
    alignSelf: 'flex-start',
  },
  messageBubbleLeft: {
    backgroundColor: 'transparent',
    borderLeftWidth: 1.5,
    borderLeftColor: '#84CC16',
  },
  messageBubbleRight: {
    backgroundColor: 'transparent',
    borderLeftWidth: 1.5,
    borderLeftColor: '#0B8DE9',
  },
  messageBubbleSelected: {
    backgroundColor: "#364154", // Additional highlight for bubble
  },
  messageText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    lineHeight: moderateScale(20),
  },
  messageTimestamp: {
    fontSize: moderateScale(11),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    color: '#9ca3af',
    marginLeft: scale(8),
  },
  messagePinIcon: {
    width: scale(12),
    height: scale(12),
    tintColor: '#84CC16',
    marginLeft: scale(4),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    backgroundColor: '#364154',
    borderTopWidth: 1,
    borderTopColor: '#3a4a5c',
  },
  plusButton: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    backgroundColor: '#677489',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
  },
  plusIcon: {
    color: '#ffffff',
    fontSize: moderateScale(20),
    fontWeight: '500',
  },
  textInput: {
    flex: 1,
    backgroundColor: '#364154',
    borderRadius: moderateScale(20),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(10),
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    maxHeight: verticalScale(100),
    borderWidth: 1,
    borderColor: "#677489"
  },
  sendButton: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    backgroundColor: '#364154',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: scale(12),
  },
  sendIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#0A8DE9',
  },
  keyboardView: {
    flex: 1,
  },
  headerActionButton: {
    padding: scale(8),
    width: scale(40),
    height: scale(40),
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: scale(2),
  },
  headerActionIcon: {
    width: scale(24),
    height: scale(24),
    tintColor: "#97A3B6"
  },
  headerActionIconUnpin: {
    transform: [{ rotate: '45deg' }],
  },
  messageMenuOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    zIndex: 998,
    elevation: 998,
  },
  fileContainer: {
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: moderateScale(12),
    overflow: 'hidden',
    backgroundColor: '#1E293B',
    marginBottom: verticalScale(8),
  },
  messageImage: {
    width: '100%',
    height: '100%',
  },
  filePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: scale(16),
  },
  fileIcon: {
    width: scale(40),
    height: scale(40),
    tintColor: '#94A3B8',
    marginBottom: verticalScale(8),
  },
  fileText: {
    color: '#94A3B8',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
  },
  reactionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: verticalScale(8),
  },
  reactionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#334155',
    borderRadius: moderateScale(12),
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(2),
    marginRight: scale(4),
    marginBottom: scale(4),
  },
  reactionEmoji: {
    fontSize: moderateScale(12),
    marginRight: scale(2),
  },
  reactionCount: {
    color: '#ffffff',
    fontSize: moderateScale(10),
    fontFamily: Fonts.medium,
  },
  pinnedHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0E2A42',
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(10),
    borderBottomWidth: 1,
    borderBottomColor: '#3a4a5c',
    zIndex: 999,
  },
  pinnedHeaderAvatar: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: '#364154',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
  },
  pinnedHeaderAvatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: scale(16),
  },
  pinnedHeaderAvatarText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.semiBold,
  },
  pinnedHeaderContent: {
    flex: 1,
    marginRight: scale(12),
  },
  pinnedHeaderText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    lineHeight: moderateScale(20),
  },
  pinnedHeaderPinIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#84CC16', // Green color from the image
    transform: [{ rotate: '45deg' }], // Rotate to make it look like an "unpin" icon
  },
  systemMessageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: verticalScale(12),
    paddingHorizontal: scale(20),
    width: '100%',
  },
  systemMessageBadge: {
    backgroundColor: '#364154',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(15),
  },
  systemMessageText: {
    color: '#9ca3af',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    textAlign: 'center',
  },
});

