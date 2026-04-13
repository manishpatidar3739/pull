import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import Modal from 'react-native-modal';
import { moderateScale, scale, verticalScale } from '../../../../utils/scale';
import { Fonts } from '../../../../theme/Fonts';
import { GroupMember } from './GroupInfoView';
import CustomToggleGroup from './CustomToggleGroup';

interface MemberActionModalProps {
  isVisible: boolean;
  onClose: () => void;
  member: GroupMember | null;
  isCurrentUserAdmin: boolean;
  onMessage: (member: GroupMember) => void;
  onToggleAdmin: (member: GroupMember, value: boolean) => void;
  onToggleDisablePosting: (member: GroupMember, value: boolean) => void;
  onKickMember: (member: GroupMember) => void;
  isCurrentUserCreator?: boolean;
  onAssignCreator?: (member: GroupMember) => void;
  isCommunity?: boolean;
}

const MemberActionModal: React.FC<MemberActionModalProps> = ({
  isVisible,
  onClose,
  member,
  isCurrentUserAdmin,
  onMessage,
  onToggleAdmin,
  onToggleDisablePosting,
  onKickMember,
  isCurrentUserCreator = false,
  onAssignCreator,
  isCommunity = false,
}) => {
  if (!member) return null;

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
      statusBarTranslucent
      style={{ margin: 0 }}
    >
      <View style={styles.modalOverlay}>

        <View style={styles.container}>
          {/* Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>

          {/* Member Info Section */}
          <View style={styles.profileSection}>
            <View style={styles.avatarContainer}>
              {member.avatar ? (
                <Image source={{ uri: member.avatar }} style={styles.avatar} />
              ) : (
                <View style={[styles.avatar, styles.initialsAvatar]}>
                  <Text style={styles.initialsText}>{getInitials(member.name)}</Text>
                </View>
              )}
            </View>
            <Text style={styles.memberName}>{member.name}</Text>
            <Text style={styles.memberEmail}>{member.username || member.status || ''}</Text>
          </View>

          <View style={styles.divider} />

          {/* Actions List */}
          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={styles.actionItem}
              onPress={() => {
                onMessage(member);
                onClose();
              }}
            >
              <Text style={styles.actionText}>Message</Text>
            </TouchableOpacity>

            {isCurrentUserAdmin && (
              <>
                <View style={styles.actionItemRow}>
                  <Text style={styles.actionText}>{isCommunity ? 'Make Community Admin' : 'Make Group Admin'}</Text>
                  <CustomToggleGroup
                    value={member.isAdmin ?? false}
                    onToggle={() => onToggleAdmin(member, !member.isAdmin)}
                  />
                </View>

                <View style={styles.actionItemRow}>
                  <Text style={styles.actionText}>Disable Posting</Text>
                  <CustomToggleGroup
                    value={member.postsDisabled ?? false}
                    onToggle={() => onToggleDisablePosting(member, !member.postsDisabled)}
                  />
                </View>

                <TouchableOpacity
                  style={styles.actionItem}
                  onPress={() => {
                    onKickMember(member);
                  }}
                >
                  <Text style={[styles.actionText, styles.kickText]}>Kick {isCommunity ? 'Member' : 'Member'}</Text>
                </TouchableOpacity>

                {isCommunity && isCurrentUserCreator && (
                  <TouchableOpacity
                    style={styles.actionItem}
                    onPress={() => {
                      onAssignCreator?.(member);
                    }}
                  >
                    <Text style={[styles.actionText, { color: '#FFD700' }]}>Transfer Ownership (Make Creator)</Text>
                  </TouchableOpacity>
                )}
              </>
            )}
          </View>
        </View>
      </View>

    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#0F1525',
    padding: scale(25),
    height: '60%',
    paddingTop: scale(30),
    borderTopLeftRadius: verticalScale(20),
    borderTopRightRadius: verticalScale(20)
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
    fontWeight: 800
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: verticalScale(20),
  },
  avatarContainer: {
    width: scale(80),
    height: scale(80),
    borderRadius: scale(40),
    overflow: 'hidden',
    marginBottom: verticalScale(12),
    backgroundColor: '#364154',
  },
  avatar: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  initialsAvatar: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  initialsText: {
    color: '#ffffff',
    fontSize: moderateScale(28),
    fontFamily: Fonts.bold,
  },
  memberName: {
    color: '#ffffff',
    fontSize: moderateScale(18),
    fontFamily: Fonts.semiBold,
    marginBottom: verticalScale(4),
    fontWeight: 500
  },
  memberEmail: {
    color: '#ffffff',
    fontSize: moderateScale(13),
    fontFamily: Fonts.regular,
    fontWeight: 400
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: -scale(20),
    marginBottom: verticalScale(10),
  },
  actionsContainer: {
    paddingTop: verticalScale(5),
  },
  actionItem: {
    paddingVertical: verticalScale(15),
  },
  actionItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(12),
  },
  actionText: {
    color: '#ffffff',
    fontSize: moderateScale(13),
    fontFamily: Fonts.regular,
    fontWeight: 500,
  },
  kickText: {
  },
});

export default MemberActionModal;
