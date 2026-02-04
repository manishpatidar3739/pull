import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { styles } from './notificationOptionsModalStyles';

interface NotificationOptionsModalProps {
  visible: boolean;
  onClose: () => void;
  onMarkAllAsRead: () => void;
  onShowUnread: () => void;
  onClearAll: () => void;
  onNotificationSettings: () => void;
}

const NotificationOptionsModal: React.FC<NotificationOptionsModalProps> = ({
  visible,
  onClose,
  onMarkAllAsRead,
  onShowUnread,
  onClearAll,
  onNotificationSettings,
}) => {
  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.modalContainer}>
            {/* Option: Mark All As Read */}
            <TouchableOpacity
              style={styles.optionButton}
              onPress={onMarkAllAsRead}
              activeOpacity={0.7}
            >
              <Text style={styles.optionText}>Mark All As Read</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Option: Show Unread */}
            {/* <TouchableOpacity
              style={styles.optionButton}
              onPress={onShowUnread}
              activeOpacity={0.7}
            >
              <Text style={styles.optionText}>Show Unread</Text>
            </TouchableOpacity> */}

            {/* Divider */}
            <View style={styles.divider} />

            {/* Option: Clear All */}
            <TouchableOpacity
              style={styles.optionButton}
              onPress={onClearAll}
              activeOpacity={0.7}
            >
              <Text style={styles.optionText}>Clear All</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Option: Notification Settings */}
            <TouchableOpacity
              style={[styles.optionButton, styles.lastOption]}
              onPress={onNotificationSettings}
              activeOpacity={0.7}
            >
              <Text style={styles.optionText}>Notification Settings</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default NotificationOptionsModal;

