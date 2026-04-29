import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, scale, verticalScale } from '../../../../utils/scale';
import CustomToggleGroup from './CustomToggleGroup';

interface GroupOptionsModalProps {
  visible: boolean;
  onClose: () => void;
  onModalHide?: () => void;
  isMuted: boolean;
  onToggleMute: (value: boolean) => void;
  onAddMembers: () => void;
  onChangeGroupPhoto: () => void;
  onShareConversation: () => void;
  onLeaveConversation: () => void;
  onDeleteGroup?: () => void;
  isUserCreator?: boolean;
  isUserAdmin?: boolean;
  onEditCommunitySettings?: () => void;
}

const GroupOptionsModal: React.FC<GroupOptionsModalProps> = ({
  visible,
  onClose,
  onModalHide,
  isMuted,
  onToggleMute,
  onAddMembers,
  onChangeGroupPhoto,
  onShareConversation,
  onLeaveConversation,
  onDeleteGroup,
  isCommunity = false,
  isUserCreator = false,
  isUserAdmin = false,
  onEditCommunitySettings,
}) => {
  return (
    <Modal
      isVisible={visible}
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
      onModalHide={onModalHide}
      statusBarTranslucent
      style={{ margin: 0 }}
    >
      <TouchableOpacity activeOpacity={1} style={styles.overlay} onPress={onClose}>
        <TouchableOpacity activeOpacity={1} style={styles.container} onPress={(e) => e.stopPropagation()}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>

          <View style={styles.actionsContainer}>
            <View style={styles.actionItemRow}>
              <Text style={styles.actionText}>Mute Chat</Text>
              <CustomToggleGroup value={isMuted} onToggle={() => onToggleMute(!isMuted)} />
            </View>
          </View>

          <TouchableOpacity style={styles.actionItem} onPress={onAddMembers} activeOpacity={0.8}>
            <Text style={styles.actionText}>Add Members</Text>
          </TouchableOpacity>
          
          {isCommunity && (isUserCreator || isUserAdmin) && (
            <TouchableOpacity style={styles.actionItem} onPress={onEditCommunitySettings} activeOpacity={0.8}>
              <Text style={styles.actionText}>Edit Community Settings</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.actionItem} onPress={onChangeGroupPhoto} activeOpacity={0.8}>
            <Text style={styles.actionText}>{isCommunity ? 'Change Community Chat Photo' : 'Change Group Chat Photo'}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} onPress={onShareConversation} activeOpacity={0.8}>
            <Text style={styles.actionText}>Share Conversation</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} onPress={onLeaveConversation} activeOpacity={0.8}>
            <Text style={[styles.actionText, styles.dangerText]}>{isCommunity ? 'Leave Community' : 'Leave Conversation'}</Text>
          </TouchableOpacity>

          {isUserCreator && (
            <TouchableOpacity style={styles.actionItem} onPress={onDeleteGroup} activeOpacity={0.8}>
              <Text style={[styles.actionText, styles.dangerText]}>{isCommunity ? 'Delete Community' : 'Delete Group'}</Text>
            </TouchableOpacity>
          )}
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#0F1525',
    padding: scale(25),
    minHeight: '42%',
    paddingTop: scale(50),
    borderTopLeftRadius: verticalScale(20),
    borderTopRightRadius: verticalScale(20),
  },
  closeButton: {
    position: 'absolute',
    right: scale(15),
    top: scale(15),
    zIndex: 10,
  },
  closeButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(20),
    fontWeight: '800',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: -scale(20),
    marginBottom: verticalScale(8),
  },
  actionsContainer: {
    paddingTop: verticalScale(4),
  },
  actionItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(12),
  },
  actionItem: {
    paddingVertical: verticalScale(15),
  },
  actionText: {
    color: '#ffffff',
    fontFamily: Fonts.regular,
    fontSize: moderateScale(13),
    fontWeight: '500',
  },
  dangerText: {
    color: '#FF3B30',
  },
});

export default GroupOptionsModal;
