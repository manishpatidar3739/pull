import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { USER_AVATAR_ICON } from '../../../../theme/constantImages';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { Follower } from './FollowersView';

interface RemoveFollowerModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  follower: Follower | null;
}

const RemoveFollowerModal: React.FC<RemoveFollowerModalProps> = ({
  visible,
  onClose,
  onConfirm,
  follower,
}) => {
  if (!follower) return null;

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
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeIcon}>✕</Text>
          </TouchableOpacity>

          {/* Profile Picture with X Icon Overlay */}
          <View style={styles.profileContainer}>
            <View style={[styles.avatarContainer, !follower.profilePic && { backgroundColor: '#3a4a5c', justifyContent: 'center', alignItems: 'center' }]}>
              {follower.profilePic ? (
                <Image
                  source={{ uri: follower.profilePic }}
                  style={styles.avatar}
                  resizeMode="cover"
                />
              ) : (
                <Text style={{ color: '#ffffff', fontSize: moderateScale(24), fontFamily: Fonts.bold }}>
                  {follower.avatar}
                </Text>
              )}
            </View>
            <View style={styles.xIconOverlay}>
              <Text style={styles.xIconText}>✕</Text>
            </View>
          </View>

          {/* Title */}
          <Text style={styles.title}>Remove {follower.name}</Text>

          {/* Confirmation Message */}
          <Text style={styles.message}>
            Are you sure you want to remove this follower
          </Text>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={onClose}
              activeOpacity={0.7}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => {
                onConfirm();
                onClose();
              }}
              activeOpacity={0.7}
            >
              <Text style={styles.deleteButtonText}>Delete</Text>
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    backgroundColor: '#131926',
    borderRadius: moderateScale(12),
    padding: scale(24),
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: scale(16),
    right: scale(16),
    width: scale(32),
    height: scale(32),
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: {
    color: '#ffffff',
    fontSize: moderateScale(20),
    fontFamily: Fonts.regular,
  },
  profileContainer: {
    marginTop: verticalScale(20),
    marginBottom: verticalScale(20),
    position: 'relative',
  },
  avatarContainer: {
    width: scale(80),
    height: scale(80),
    borderRadius: scale(40),
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  xIconOverlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: scale(24),
    height: scale(24),
    borderRadius: scale(12),
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#131926',
  },
  xIconText: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.bold,
    fontWeight: '700',
  },
  title: {
    color: '#ffffff',
    fontSize: moderateScale(20),
    fontFamily: Fonts.bold,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: verticalScale(12),
  },
  message: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    textAlign: 'center',
    marginBottom: verticalScale(24),
  },
  buttonContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: scale(12),
  },
  cancelButton: {
    flex: 1,
    height: verticalScale(44),
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: '#ffffff',
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
  deleteButton: {
    flex: 1,
    height: verticalScale(44),
    borderRadius: moderateScale(8),
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
});

export default RemoveFollowerModal;

