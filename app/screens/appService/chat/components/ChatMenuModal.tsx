import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Dimensions,
  FlatList,
} from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

const { width } = Dimensions.get('window');

interface ChatMenuModalProps {
  visible: boolean;
  onClose: () => void;
  isGroupChat: boolean;
  onGroupInfo?: () => void;
  onSearch?: () => void;
  onAddMembers?: () => void;
  onClearChat?: () => void;
  onLeaveGroup?: () => void;
  onViewProfile?: () => void;
  onBlockUser?: () => void;
  isAdmin?: boolean;
  isCommunity?: boolean;
}

interface MenuOption {
  label: string;
  onPress?: () => void;
  isDanger?: boolean;
}

const ChatMenuModal: React.FC<ChatMenuModalProps> = ({
  visible = false,
  onClose,
  isGroupChat = false,
  onGroupInfo,
  onSearch,
  onAddMembers,
  onClearChat,
  onLeaveGroup,
  onViewProfile,
  onBlockUser,
  isAdmin = false,
  isCommunity = false,
}) => {
  if (!visible) return null;

  const handleMenuItemPress = (callback?: () => void) => {
    if (callback) {
      callback();
    }
    onClose();
  };

  // Build menu options based on chat type
  const buildMenuOptions = (): MenuOption[] => {
    const options: MenuOption[] = [];

    if (isGroupChat) {
      if (onGroupInfo) options.push({ label: isCommunity ? 'Community Info' : 'Group Info', onPress: onGroupInfo });
      // if (onSearch) options.push({ label: 'Search', onPress: onSearch });
      if (onAddMembers && isAdmin) options.push({ label: 'Add Members', onPress: onAddMembers });
      if (onClearChat) options.push({ label: 'Clear Chat', onPress: onClearChat });
      if (onLeaveGroup && !isAdmin) options.push({ label: isCommunity ? 'Leave Community' : 'Leave Group', onPress: onLeaveGroup, isDanger: true });
    } else {
      if (onViewProfile) options.push({ label: 'View Profile', onPress: onViewProfile });
      if (onClearChat) options.push({ label: 'Clear Chat', onPress: onClearChat });
      // if (onBlockUser) options.push({ label: 'Block User', onPress: onBlockUser, isDanger: true });
    }

    return options;
  };

  const menuOptions = buildMenuOptions();

  const renderMenuItem = ({ item, index }: { item: MenuOption; index: number }) => (
    <TouchableOpacity
      style={[
        styles.pickerItem,
        index !== menuOptions.length - 1 && styles.pickerItemWithBorder,
      ]}
      onPress={() => handleMenuItemPress(item.onPress)}
      activeOpacity={0.7}
    >
      <Text style={[
        styles.pickerItemText,
        item.isDanger && styles.dangerText,
      ]}>
        {item.label}
      </Text>
    </TouchableOpacity>
  );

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
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.pickerContainer}>
            <FlatList
              data={menuOptions}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderMenuItem}
              showsVerticalScrollIndicator={false}
              scrollEnabled={false}
            />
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
    paddingHorizontal: scale(20),
  },
  pickerContainer: {
    width: width * 0.75,
    maxWidth: 340,
    backgroundColor: '#111A2D',
    borderRadius: moderateScale(16),
    overflow: 'hidden',
    paddingVertical: verticalScale(12),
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
  pickerItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(18),
    paddingHorizontal: scale(20),
  },
  pickerItemWithBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#677489',
  },
  pickerItemText: {
    color: '#ffffff',
    fontSize: moderateScale(13),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    textAlign: 'center',
  },
  dangerText: {
    color: '#FF6B6B',
  },
});

export default ChatMenuModal;
