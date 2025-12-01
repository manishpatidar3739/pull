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
  CHART_ICON,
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
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);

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

  const safeContacts = contacts && Array.isArray(contacts) ? contacts : [];
  const contactsList = safeContacts.length > 0 ? safeContacts : defaultContacts;

  const filteredContacts = useMemo(() => {
    if (!Array.isArray(contactsList)) return [];
    if (!searchQuery.trim()) {
      return contactsList;
    }
    const query = searchQuery.toLowerCase().trim();
    return contactsList.filter((contact) =>
      contact && contact.name && contact.name.toLowerCase().includes(query)
    );
  }, [contactsList, searchQuery]);

  const handleClose = () => {
    setSearchQuery('');
    setSelectedContacts([]);
    onClose();
  };

  const handleContactToggle = (contactId: string) => {
    setSelectedContacts(prev => {
      const safePrev = Array.isArray(prev) ? prev : [];
      if (safePrev.includes(contactId)) {
        return safePrev.filter(id => id !== contactId);
      } else {
        return [...safePrev, contactId];
      }
    });
  };

  const renderContactItem = ({ item }: { item: Contact }) => {
    const isSelected = selectedContacts.includes(item.id);
    return (
      <TouchableOpacity 
        style={styles.contactItem} 
        activeOpacity={0.7}
        onPress={() => handleContactToggle(item.id)}
      >
        <View style={styles.contactAvatar}>
          <Text style={styles.contactAvatarText}>
            {item.name.substring(0, 2).toUpperCase()}
          </Text>
        </View>
        <View style={styles.contactInfo}>
          <Text style={styles.contactName} numberOfLines={1}>
            {item.name}
          </Text>
          <View style={styles.contactStatus}>
            <Image source={CHART_ICON} style={styles.chartIcon} />
            <Text style={styles.statusText}>Shared a poll</Text>
          </View>
        </View>
        <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
          {isSelected && (
            <Text style={styles.checkmark}>✓</Text>
          )}
        </View>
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
          <View style={styles.grabHandle} />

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

          {/* Contacts List */}
          <FlatList
            data={filteredContacts}
            renderItem={renderContactItem}
            keyExtractor={(item) => item.id}
            style={styles.contactsContainer}
            contentContainerStyle={styles.contactsList}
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
  grabHandle: {
    width: scale(40),
    height: scale(4),
    backgroundColor: '#3a4a5c',
    borderRadius: moderateScale(2),
    alignSelf: 'center',
    marginTop: verticalScale(12),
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
    maxHeight: verticalScale(400),
  },
  contactsList: {
    paddingBottom: verticalScale(10),
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(4),
  },
  contactAvatar: {
    width: scale(48),
    height: scale(48),
    borderRadius: scale(24),
    backgroundColor: '#3a4a5c',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
    borderWidth: 1,
    borderColor: '#ffffff',
  },
  contactAvatarText: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
  },
  contactInfo: {
    flex: 1,
    flexDirection: 'column',
  },
  contactName: {
    color: '#ffffff',
    fontSize: moderateScale(14),
    fontFamily: Fonts.regular,
    fontWeight: '500',
    marginBottom: verticalScale(4),
  },
  contactStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chartIcon: {
    width: scale(14),
    height: scale(14),
    marginRight: scale(6),
    resizeMode: 'contain',
  },
  statusText: {
    color: '#9ca3af',
    fontSize: moderateScale(12),
    fontFamily: Fonts.regular,
    fontWeight: '400',
  },
  checkbox: {
    width: scale(20),
    height: scale(20),
    borderRadius: moderateScale(10),
    borderWidth: 2,
    borderColor: '#ffffff',
    marginLeft: scale(12),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkboxSelected: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: moderateScale(12),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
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

