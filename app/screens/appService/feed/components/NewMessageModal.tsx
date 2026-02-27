import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Image,
} from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import {
  ACCOUNT_CIRCLE_ICON,
  SEARCH_FRNDS_ICON,
  COMMUNITY_ICON,
  FRIENDS_ONLY_ICON,
  NEW_COMMUNITY_ICON,
} from '../../../../theme/constantImages';

interface NewMessageModalProps {
  visible: boolean;
  onClose: () => void;
  onNewChat?: () => void;
  onNewGroup?: () => void;
  onNewCommunity?: () => void;
}

/**
 * NewMessageModal Component
 * 
 * Modal that appears when user clicks the plus icon in message section
 * Shows three options: New Chat, New Group, New Community
 * 
 * Usage:
 * ```typescript
 * <NewMessageModal
 *   visible={modalVisible}
 *   onClose={() => setModalVisible(false)}
 *   onNewChat={() => console.log('New Chat')}
 *   onNewGroup={() => console.log('New Group')}
 *   onNewCommunity={() => console.log('New Community')}
 * />
 * ```
 */
const NewMessageModal: React.FC<NewMessageModalProps> = ({
  visible = false,
  onClose,
  onNewChat,
  onNewGroup,
  onNewCommunity,
}) => {
  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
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
          {/* Close Button */}
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
            activeOpacity={0.7}
          >
            <Text style={styles.closeIcon}>✕</Text>
          </TouchableOpacity>

          {/* Menu Options */}
          <View style={styles.menuContainer}>
            {/* New Chat */}
            {onNewChat && (
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  onNewChat();
                  onClose();
                }}
                activeOpacity={0.7}
              >
                <Image
                  source={ACCOUNT_CIRCLE_ICON}
                  style={styles.menuIcon}
                  resizeMode="contain"
                />
                <Text style={styles.menuText}>New Chat</Text>
              </TouchableOpacity>
            )}

            {/* New Group */}
            {onNewGroup && (
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  onNewGroup();
                  onClose();
                }}
                activeOpacity={0.7}
              >
                <Image
                  source={FRIENDS_ONLY_ICON}
                  style={styles.menuIcon}
                  resizeMode="contain"
                />
                <Text style={styles.menuText}>New Group</Text>
              </TouchableOpacity>
            )}

            {/* New Community */}
            {/* {onNewCommunity && (
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  onNewCommunity();
                  onClose();
                }}
                activeOpacity={0.7}
              >
                <Image
                  source={NEW_COMMUNITY_ICON}
                  style={styles.menuIcon}
                  resizeMode="contain"
                />
                <Text style={styles.menuText}>New Community</Text>
              </TouchableOpacity>
            )} */}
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: scale(20),
  },
  modalContainer: {
    width: '90%',
    maxWidth: 320,
    backgroundColor: '#111A2D', // Dark blue-grey matching screenshot
    borderRadius: moderateScale(16),
    paddingVertical: verticalScale(50),
    paddingHorizontal: scale(20),
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  closeButton: {
    position: 'absolute',
    top: scale(16),
    right: scale(16),
    width: scale(32),
    height: scale(32),
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  closeIcon: {
    color: '#ffffff',
    fontSize: moderateScale(20),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  menuContainer: {
    paddingTop: verticalScale(8),
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(14),
    paddingHorizontal: scale(16),
    borderRadius: moderateScale(7),
    marginVertical: verticalScale(5),
    backgroundColor: '#364154', // Subtle highlight
  },
  menuIcon: {
    width: scale(22),
    height: scale(22),
    marginRight: scale(16),
    tintColor: '#ffffff',
  },
  menuText: {
    color: '#ffffff',
    fontSize: moderateScale(15),
    fontFamily: Fonts.regular,
    fontWeight: '500',
    flex: 1,
  },
});

export default NewMessageModal;

