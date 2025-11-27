import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Image,
  StyleSheet,
  FlatList,
  TextInput,
} from 'react-native';
import {
  SEARCH_ICON,
  PROFILE_COPYLINK_ICON,
  PROFILE_SHARETO_ICON,
  PROFILE_WHATSAPP_ICON,
  PROFILE_INSTAGRAM_ICON,
} from '../../../../theme/constantImages';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

interface Contact {
  id: string;
  name: string;
  avatar?: string;
}

interface SharePollModalProps {
  visible: boolean;
  onClose: () => void;
  onCopyLink?: () => void;
  onShareTo?: () => void;
  onWhatsApp?: () => void;
  onInstagram?: () => void;
  onCopy?: () => void;
  contacts?: Contact[];
}

/**
 * SharePollModal Component
 * 
 * Modal for sharing a poll - same design as profile share modal
 */
const SharePollModal: React.FC<SharePollModalProps> = ({
  visible,
  onClose,
  onCopyLink,
  onShareTo,
  onWhatsApp,
  onInstagram,
  onCopy,
  contacts = [],
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Default contacts if none provided
  const defaultContacts: Contact[] = [
    { id: '1', name: 'Jhon Edwert', avatar: '' },
    { id: '2', name: 'Jhon Edwert', avatar: '' },
    { id: '3', name: 'Jhon Edwert', avatar: '' },
    { id: '4', name: 'Jhon Edwert', avatar: '' },
    { id: '5', name: 'Jhon Edwert', avatar: '' },
    { id: '6', name: 'Jhon Edwert', avatar: '' },
    { id: '7', name: 'Jhon Edwert', avatar: '' },
    { id: '8', name: 'Jhon Edwert', avatar: '' },
    { id: '9', name: 'Jhon Edwert', avatar: '' },
    { id: '10', name: 'Jhon Edwert', avatar: '' },
    { id: '11', name: 'Jhon Edwert', avatar: '' },
    { id: '12', name: 'Jhon Edwert', avatar: '' },
  ];

  const contactsList = contacts.length > 0 ? contacts : defaultContacts;

  const filteredContacts = useMemo(() => {
    if (!searchQuery.trim()) {
      return contactsList;
    }
    const query = searchQuery.toLowerCase().trim();
    return contactsList.filter((contact) =>
      contact.name.toLowerCase().includes(query)
    );
  }, [contactsList, searchQuery]);

  const handleClose = () => {
    setSearchQuery('');
    onClose();
  };

  const renderContactItem = ({ item }: { item: Contact }) => {
    return (
      <TouchableOpacity style={styles.contactItem} activeOpacity={0.7}>
        <View style={styles.contactAvatar}>
          <Text style={styles.contactAvatarText}>
            {item.name.substring(0, 2).toUpperCase()}
          </Text>
        </View>
        <Text style={styles.contactName} numberOfLines={1}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={handleClose}
      >
        <TouchableOpacity
          style={styles.modalContainer}
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <View style={styles.searchBar}>
              <Image source={SEARCH_ICON} style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search"
                placeholderTextColor="#677489"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
          </View>

          <View style={styles.divider} />

          {/* Contacts Grid */}
          <FlatList
            data={filteredContacts}
            renderItem={renderContactItem}
            keyExtractor={(item) => item.id}
            numColumns={3}
            style={styles.contactsContainer}
            contentContainerStyle={styles.contactsGrid}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No contacts found</Text>
              </View>
            }
          />

          <View style={styles.divider} />

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => {
                onCopyLink?.();
                handleClose();
              }}
              activeOpacity={0.7}
            >
              <View style={styles.actionButton}>
                <Image source={PROFILE_COPYLINK_ICON} style={styles.actionIcon} />
              </View>
              <Text style={styles.actionLabel}>Copy Link</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => {
                onShareTo?.();
                handleClose();
              }}
              activeOpacity={0.7}
            >
              <View style={styles.actionButton}>
                <Image source={PROFILE_SHARETO_ICON} style={styles.actionIcon} />
              </View>
              <Text style={styles.actionLabel}>Share to...</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => {
                onWhatsApp?.();
                handleClose();
              }}
              activeOpacity={0.7}
            >
              <View style={styles.actionButton}>
                <Image source={PROFILE_WHATSAPP_ICON} style={styles.actionIcon} />
              </View>
              <Text style={styles.actionLabel}>WhatsApp</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => {
                onInstagram?.();
                handleClose();
              }}
              activeOpacity={0.7}
            >
              <View style={styles.actionButton}>
                <Image source={PROFILE_INSTAGRAM_ICON} style={styles.actionIcon} />
              </View>
              <Text style={styles.actionLabel}>Instagram</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => {
                onCopy?.();
                handleClose();
              }}
              activeOpacity={0.7}
            >
              <View style={styles.actionButton}>
                <Image source={PROFILE_COPYLINK_ICON} style={styles.actionIcon} />
              </View>
              <Text style={styles.actionLabel}>Copy</Text>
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
    justifyContent: 'flex-end',
  },
  modalContainer: {
    width: '100%',
    maxHeight: '70%',
    backgroundColor: '#131926',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
  },
  searchContainer: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(16),
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#202A3A',
    borderRadius: moderateScale(25),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
  },
  searchIcon: {
    width: scale(18),
    height: scale(18),
    tintColor: '#9ca3af',
    marginRight: scale(10),
    resizeMode: 'contain',
  },
  searchInput: {
    flex: 1,
    color: '#677489',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  contactsContainer: {
    paddingTop: verticalScale(16),
    paddingHorizontal: scale(20),
    maxHeight: verticalScale(320),
  },
  contactsGrid: {
    paddingBottom: verticalScale(10),
  },
  contactItem: {
    width: '33.33%',
    alignItems: 'center',
    marginBottom: verticalScale(20),
    paddingHorizontal: scale(8),
  },
  contactAvatar: {
    width: scale(55),
    height: scale(55),
    borderRadius: scale(32),
    backgroundColor: '#3a4a5c',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(8),
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  contactAvatarText: {
    color: '#ffffff',
    fontSize: moderateScale(20),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  contactName: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '500',
    textAlign: 'center',
  },
  actionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(16),
    justifyContent: 'space-around',
    backgroundColor: '#202A3A',
    paddingBottom: verticalScale(30),
  },
  actionItem: {
    alignItems: 'center',
    paddingHorizontal: scale(8),
  },
  actionButton: {
    width: scale(56),
    height: scale(56),
    borderRadius: scale(28),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(8),
  },
  actionIcon: {
    width: scale(40),
    height: scale(40),
    resizeMode: 'contain',
  },
  actionLabel: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    textAlign: 'center',
  },
  emptyContainer: {
    paddingVertical: verticalScale(40),
    alignItems: 'center',
  },
  emptyText: {
    color: '#9ca3af',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
});

export default SharePollModal;

