import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { PROFILE_CAMERA_ICON } from '../../../../theme/constantImages';
import { Image } from 'react-native';

interface ImagePickerModalProps {
  visible: boolean;
  onClose: () => void;
  onCameraPress: () => void;
  onGalleryPress: () => void;
}

const ImagePickerModal: React.FC<ImagePickerModalProps> = ({
  visible,
  onClose,
  onCameraPress,
  onGalleryPress,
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
          {/* Camera Option */}
          <TouchableOpacity
            style={styles.optionItem}
            onPress={() => {
              onCameraPress();
              onClose();
            }}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <Image
                source={PROFILE_CAMERA_ICON}
                style={styles.optionIcon}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.optionText}>Camera</Text>
          </TouchableOpacity>

          {/* Gallery Option */}
          <TouchableOpacity
            style={styles.optionItem}
            onPress={() => {
              onGalleryPress();
              onClose();
            }}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <Image
                source={PROFILE_CAMERA_ICON}
                style={styles.optionIcon}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.optionText}>Gallery</Text>
          </TouchableOpacity>

          {/* Cancel Button */}
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onClose}
            activeOpacity={0.7}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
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
    padding: scale(20),
  },
  modalContainer: {
    width: '90%',
    maxWidth: 320,
    backgroundColor: '#111A2D',
    borderRadius: moderateScale(16),
    paddingVertical: verticalScale(20),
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
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(16),
    borderRadius: moderateScale(8),
    marginBottom: verticalScale(8),
    backgroundColor: '#1B2438',
  },
  iconContainer: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: '#364154',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(16),
  },
  optionIcon: {
    width: scale(20),
    height: scale(20),
    tintColor: '#ffffff',
  },
  optionText: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.regular,
    fontWeight: '500',
    flex: 1,
  },
  cancelButton: {
    marginTop: verticalScale(8),
    paddingVertical: verticalScale(16),
    alignItems: 'center',
  },
  cancelText: {
    color: '#9ca3af',
    fontSize: moderateScale(16),
    fontFamily: Fonts.regular,
    fontWeight: '500',
  },
});

export default ImagePickerModal;

