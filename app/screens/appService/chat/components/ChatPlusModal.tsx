import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Dimensions,
  Image,
} from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { ADD_A_PHOTO_ICON, PULL_OF_THE_DAY_ICON } from '../../../../theme/constantImages';

const { width } = Dimensions.get('window');

interface ChatPlusModalProps {
  visible: boolean;
  onClose: () => void;
  onAttachPhoto: () => void;
  onSendPull: () => void;
}

const ChatPlusModal: React.FC<ChatPlusModalProps> = ({
  visible = false,
  onClose,
  onAttachPhoto,
  onSendPull,
}) => {
  const [pendingAction, setPendingAction] = useState<'photo' | 'pull' | null>(null);

  const handleAction = (action: 'photo' | 'pull') => {
    setPendingAction(action);
    onClose();

    // Android fallback since onDismiss is iOS only
    if (Platform.OS === 'android') {
      setTimeout(() => {
        executeAction(action);
      }, 200);
    }
  };

  const executeAction = (action: 'photo' | 'pull' | null) => {
    if (!action) return;
    if (action === 'photo') {
      onAttachPhoto();
    } else if (action === 'pull') {
      onSendPull();
    }
    setPendingAction(null);
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
      onDismiss={() => executeAction(pendingAction)}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={styles.plusMenuContainer}
          onPress={(e) => e.stopPropagation()}
        >
          <TouchableOpacity
            style={styles.plusMenuItem}
            onPress={() => handleAction('photo')}
            activeOpacity={0.7}
          >
            <Text style={styles.plusMenuItemText}>Attach a Photo</Text>
          </TouchableOpacity>

          <View style={styles.separator} />

          <TouchableOpacity
            style={styles.plusMenuItem}
            onPress={() => handleAction('pull')}
            activeOpacity={0.7}
          >
            <Text style={styles.plusMenuItemText}>Send a Pull</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: verticalScale(100), // Positioned above the input bar
  },
  plusMenuContainer: {
    width: width * 0.9,
    backgroundColor: '#111A2D',
    borderRadius: moderateScale(16),
    overflow: 'hidden',
    paddingVertical: verticalScale(8),
    borderWidth: 1,
    borderColor: '#3a4a5c',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  plusMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(20),
  },
  iconContainer: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    backgroundColor: '#364154',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(16),
  },
  menuIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#ffffff',
  },
  plusMenuItemText: {
    color: '#ffffff',
    fontSize: moderateScale(15),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  separator: {
    height: 1,
    backgroundColor: '#3a4a5c',
    marginHorizontal: scale(20),
  },
});

export default ChatPlusModal;
