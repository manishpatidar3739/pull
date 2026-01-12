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
  USER_SHARE_ICON,
  USER_BLOCK_ICON,
  USER_REPORT_ICON,
} from '../../../../theme/constantImages';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

interface UserProfileActionsModalProps {
  visible: boolean;
  onClose: () => void;
  onShare: () => void;
  onBlock: () => void;
  onReport: () => void;
  isBlocked: boolean;
}

const UserProfileActionsModal: React.FC<UserProfileActionsModalProps> = ({
  visible,
  onClose,
  onShare,
  onBlock,
  onReport,
  isBlocked,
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
            {/* Share this profile */}
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                onShare();
                onClose();
              }}
              activeOpacity={0.7}
            >
              <Image source={USER_SHARE_ICON} style={styles.menuIcon} />
              <Text style={styles.menuText}>Share this profile</Text>
            </TouchableOpacity>

            {/* Block/Unblock User */}
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                onBlock();
                onClose();
              }}
              activeOpacity={0.7}
            >
              <Image source={USER_BLOCK_ICON} style={styles.menuIcon} />
              <Text style={styles.menuText}>{isBlocked ? 'Unblock User' : 'Block User'}</Text>
            </TouchableOpacity>

            {/* Report */}
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                onReport();
                onClose();
              }}
              activeOpacity={0.7}
            >
              <Image source={USER_REPORT_ICON} style={styles.reportIcon} />
              <Text style={styles.reportText}>Report...</Text>
            </TouchableOpacity>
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
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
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
    fontWeight: '400',
  },
});

export default UserProfileActionsModal;

