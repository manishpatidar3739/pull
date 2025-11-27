import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { USER_DELETE_ACCOUNT_ICON } from '../../../../theme/constantImages';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

interface DeleteAccountModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteAccountModal: React.FC<DeleteAccountModalProps> = ({
  visible,
  onClose,
  onConfirm,
}) => {
  const [isChecked, setIsChecked] = useState(false);

  const handleConfirm = () => {
    if (isChecked) {
      onConfirm();
      onClose();
    }
  };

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

          {/* Icon */}
          <View style={styles.iconContainer}>
              <Image source={USER_DELETE_ACCOUNT_ICON} style={styles.icon} />
          </View>

          {/* Title */}
          <Text style={styles.title}>Delete Account</Text>

          {/* Confirmation Message */}
          <Text style={styles.message}>
            Are you sure want to delete the account
          </Text>

          {/* Checkbox and Disclaimer */}
          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => setIsChecked(!isChecked)}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, isChecked && styles.checkboxChecked]}>
              {isChecked && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.checkboxText}>
              I understand that I won't be able recover my account.
            </Text>
          </TouchableOpacity>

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
              style={[styles.deleteButton, !isChecked && styles.deleteButtonDisabled]}
              onPress={handleConfirm}
              activeOpacity={0.7}
              disabled={!isChecked}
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
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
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
  iconContainer: {
    marginTop: verticalScale(20),
    marginBottom: verticalScale(20),
  },
  iconCircle: {
    width: scale(80),
    height: scale(80),
    borderRadius: scale(40),
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#EF4444',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  icon: {
    width: scale(55),
    height: scale(55),
    resizeMode: 'contain',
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
    marginBottom: verticalScale(20),
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '100%',
    marginBottom: verticalScale(24),
    paddingHorizontal: scale(8),
  },
  checkbox: {
    width: scale(20),
    height: scale(20),
    borderRadius: moderateScale(4),
    borderWidth: 2,
    borderColor: '#6B7280',
    backgroundColor: 'transparent',
    marginRight: scale(12),
    marginTop: scale(2),
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.bold,
    fontWeight: '700',
  },
  checkboxText: {
    flex: 1,
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    lineHeight: moderateScale(20),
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
  deleteButtonDisabled: {
    backgroundColor: '#6B7280',
    opacity: 0.5,
  },
  deleteButtonText: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
});

export default DeleteAccountModal;

