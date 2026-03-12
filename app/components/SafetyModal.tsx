import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import { USER_BLOCK_ICON, USER_REPORT_ICON } from '../theme/constantImages';
import { scale, verticalScale, moderateScale } from '../utils/scale';
import { Fonts } from '../theme/Fonts';

const { width } = Dimensions.get('window');

interface SafetyModalProps {
  isVisible: boolean;
  onClose: () => void;
  onBlock: () => void;
  onReport: () => void;
  userName?: string;
  isBlocked?: boolean;
}

/**
 * SafetyModal Component
 * 
 * Bottom sheet modal for Block and Report actions.
 * Designed to match the Figma "Block List popup".
 */
const SafetyModal: React.FC<SafetyModalProps> = ({
  isVisible,
  onClose,
  onBlock,
  onReport,
  userName = 'User',
  isBlocked = false,
}) => {
  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
      swipeDirection={['down']}
      onSwipeComplete={onClose}
      style={styles.modal}
      backdropOpacity={0.5}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      useNativeDriver
      statusBarTranslucent
    >
      <View style={styles.container}>
        {/* Grab Handle */}
        <View style={styles.handle} />
        <Text style={{ textAlign: 'center', color: '#677489', fontSize: moderateScale(12), marginTop: -verticalScale(10), marginBottom: verticalScale(10) }}>{userName}</Text>

        {/* Options */}
        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={styles.optionItem}
            onPress={() => {
              onBlock();
              onClose();
            }}
          >
            <Image source={USER_BLOCK_ICON} style={styles.icon} resizeMode="contain" />
            <Text style={styles.optionText}>{isBlocked ? 'Unblock User' : 'Block User'}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optionItem}
            onPress={() => {
              onReport();
              onClose();
            }}
          >
            <Image source={USER_REPORT_ICON} style={styles.icon} resizeMode="contain" />
            <Text style={[styles.optionText, { color: '#EF4444' }]}>Report...</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#121826',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    paddingBottom: verticalScale(30),
    paddingHorizontal: scale(20),
    minHeight: verticalScale(180),
  },
  handle: {
    width: scale(40),
    height: verticalScale(4),
    backgroundColor: '#3a4a5c',
    borderRadius: moderateScale(2),
    alignSelf: 'center',
    marginTop: verticalScale(12),
    marginBottom: verticalScale(20),
  },
  optionsContainer: {
    marginTop: verticalScale(10),
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(15),
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  icon: {
    width: scale(24),
    height: scale(24),
    marginRight: scale(16),
    tintColor: undefined, // Keep original or set color if needed
  },
  optionText: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.medium,
    fontWeight: '500',
  },
});

export default SafetyModal;
