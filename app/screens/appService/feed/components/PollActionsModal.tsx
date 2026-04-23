import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import {
  FORWARD_TO_GROUP_ICON,
  NOT_INTERESTED_ICON,
  SIDEBAR_FAVOURITES_ICON,
  USER_BLOCK_ICON,
  USER_REPORT_ICON,
  BIN_ICON,
} from '../../../../theme/constantImages';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

interface PollActionsModalProps {
  visible: boolean;
  onClose: () => void;
  onForwardToGroup?: () => void;
  onNotInterested?: () => void;
  onBlockUser?: () => void;
  onReport?: () => void;
  onFavorite?: () => void;
  isFavorite?: boolean;
  onDelete?: () => void;
  isMyPulls?: boolean;
}

/**
 * PollActionsModal Component
 * 
 * Reusable modal for poll actions (three dot menu)
 * Same design as UserProfileActionsModal
 * 
 * Usage:
 * ```typescript
 * <PollActionsModal
 *   visible={modalVisible}
 *   onClose={() => setModalVisible(false)}
 *   onForwardToGroup={() => console.log('Forward to group')}
 *   onNotInterested={() => console.log('Not interested')}
 *   onBlockUser={() => console.log('Block user')}
 *   onReport={() => console.log('Report')}
 * />
 * ```
 */
const PollActionsModal: React.FC<PollActionsModalProps> = ({
  visible,
  onClose,
  onForwardToGroup,
  onNotInterested,
  onBlockUser,
  onReport,
  onFavorite,
  isFavorite,
  onDelete,
  isMyPulls,
}) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity
          style={styles.modalContainer}
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          {/* Grab Handle */}
          <View style={styles.grabHandle} />

          {/* Menu Options */}
          <View style={styles.menuContainer}>
            {/* Forward To Group */}
            {/* {!isMyPulls && onForwardToGroup && (
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  onForwardToGroup();
                  onClose();
                }}
                activeOpacity={0.7}
              >
                <Image source={FORWARD_TO_GROUP_ICON} style={styles.menuIcon} />
                <Text style={styles.menuText}>Forward To Group</Text>
              </TouchableOpacity>
            )} */}

            {/* Not Interested */}
            {!isMyPulls && onNotInterested && (
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  onNotInterested();
                  onClose();
                }}
                activeOpacity={0.7}
              >
                <Image source={NOT_INTERESTED_ICON} style={styles.menuIcon} />
                <Text style={styles.menuText}>Not Interested</Text>
              </TouchableOpacity>
            )}

            {/* Block User */}
            {!isMyPulls && onBlockUser && (
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  onBlockUser();
                  onClose();
                }}
                activeOpacity={0.7}
              >
                <Image source={USER_BLOCK_ICON} style={styles.menuIcon} />
                <Text style={styles.menuText}>Block User</Text>
              </TouchableOpacity>
            )}

            {/* Report */}
            {!isMyPulls && onReport && (
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  onReport();
                  // Don't close modal here, let PollCard handle it
                }}
                activeOpacity={0.7}
              >
                <Image source={USER_REPORT_ICON} style={styles.reportIcon} />
                <Text style={styles.reportText}>Report...</Text>
              </TouchableOpacity>
            )}

            {/* Delete Pull */}
            {isMyPulls && onDelete && (
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  onDelete();
                  onClose();
                }}
                activeOpacity={0.7}
              >
                <Image source={BIN_ICON} style={[styles.reportIcon, { tintColor: '#EF4444' }]} />
                <Text style={styles.reportText}>Delete Pull</Text>
              </TouchableOpacity>
            )}

            {/* Favorite */}
            {onFavorite && (
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  onFavorite();
                  onClose();
                }}
                activeOpacity={0.7}
              >
                <Image
                  source={SIDEBAR_FAVOURITES_ICON}
                  style={[styles.menuIcon, { tintColor: isFavorite ? '#FFD700' : '#9ca3af' }]}
                />
                <Text style={styles.menuText}>
                  {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    width: '100%',
    backgroundColor: '#121826',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    paddingBottom: verticalScale(30),
  },
  grabHandle: {
    width: scale(40),
    height: scale(4),
    backgroundColor: '#3a4a5c',
    borderRadius: moderateScale(2),
    alignSelf: 'center',
    marginTop: verticalScale(12),
    marginBottom: verticalScale(20),
  },
  menuContainer: {
    paddingHorizontal: scale(20),
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(16),
  },
  menuIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#9ca3af',
    marginRight: scale(16),
    resizeMode: 'contain',
  },
  menuText: {
    color: '#fff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '600',
  },
  reportIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#EF4444',
    marginRight: scale(16),
    resizeMode: 'contain',
  },
  reportText: {
    color: '#EF4444',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '600',
  },
});

export default PollActionsModal;

