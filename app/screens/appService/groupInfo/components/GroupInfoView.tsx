import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
  ListRenderItem,
  Platform,
  ActivityIndicator,
  ImageBackground,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BACK_GREY_ICON, THREE_DOT_ICON, USER_AVATAR_ICON, COMMUNITY_ICON, REQUEST_ICON, GROUP_ICON } from '../../../../theme/constantImages';
import { moderateScale, scale, verticalScale } from '../../../../utils/scale';
import { styles } from './styles';

export interface GroupMember {
  email: string;
  id: string;
  name: string;
  status: string;
  avatar: string | null;
  isAdmin?: boolean;
  postsDisabled?: boolean;
  username: string
}

interface GroupInfoViewProps {
  groupName: string;
  groupStatus: string;
  groupAvatar: string | null;
  members: GroupMember[];
  onBack: () => void;
  onMenuPress: () => void;
  onMemberPress?: (member: GroupMember) => void;
  renderMemberItem?: ListRenderItem<GroupMember>;
  isLoading?: boolean;
  isUserAdmin?: boolean;
  currentUserId?: string;
  isCommunity?: boolean;
}

const GroupInfoView: React.FC<GroupInfoViewProps> = ({
  groupName,
  groupStatus,
  groupAvatar,
  members,
  onBack,
  onMenuPress,
  onMemberPress,
  renderMemberItem,
  isLoading,
  isUserAdmin,
  currentUserId,
  isCommunity = false,
}) => {
  const [isAvatarLoading, setIsAvatarLoading] = useState(false);
  const loadedAvatarRef = useRef<string | null>(null);

  useEffect(() => {
    if (
      groupAvatar &&
      groupAvatar !== loadedAvatarRef.current &&
      (groupAvatar.startsWith('http') || groupAvatar.startsWith('https'))
    ) {
      setIsAvatarLoading(true);
    } else {
      setIsAvatarLoading(false);
    }
  }, [groupAvatar]);

  // Helper function to check if avatar is a valid URI
  const isValidImageUri = (uri: string | null): boolean => {
    if (!uri || typeof uri !== 'string') return false;
    const trimmedUri = uri.trim();
    if (trimmedUri === '') return false;

    const validUriPatterns = [
      /^https?:\/\//i,
      /^file:\/\//i,
      /^content:\/\//i,
      /^data:image\//i,
    ];

    return validUriPatterns.some(pattern => pattern.test(trimmedUri));
  };

  // Default render function for member item
  const defaultRenderMemberItem: ListRenderItem<GroupMember> = ({ item }) => {
    const getInitials = (name: string) => {
      return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
    };

    return (
      <View
        style={styles.memberItem}
      >
        <View style={styles.memberInfo}>
          <View style={styles.memberAvatar}>
            {isValidImageUri(item.avatar) ? (
              <Image
                source={{ uri: item.avatar! }}
                style={styles.memberAvatarImage}
                resizeMode="cover"
              />
            ) : (
              <Text style={styles.memberAvatarText}>
                {getInitials(item.name)}
              </Text>
            )}
          </View>
          <View style={styles.memberDetails}>
            <Text style={styles.memberName} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.memberStatus} numberOfLines={1}>
              {item.username || ''}
            </Text>
          </View>
        </View>
        <View style={styles.memberBadges}>
          {item.isAdmin && (
            <View style={styles.adminBadge}>
              <Text style={styles.adminBadgeText}>Admin</Text>
            </View>
          )}
          {item.postsDisabled && (
            <Text style={styles.postsDisabledText}>Posts Disabled</Text>
          )}
        </View>
        {isUserAdmin && item.id !== currentUserId && (
          <TouchableOpacity onPress={() => onMemberPress?.(item)}>
            <Image source={THREE_DOT_ICON} style={styles.rowMenuIcon} />
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const renderMember = renderMemberItem || defaultRenderMemberItem;

  return (
    <View style={styles.container}>
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#0E2A42', '#0E1928', '#0E1015']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        locations={[0, 0.5, 1]}
        style={styles.headerGradient}
      >
        {/* Status Bar Spacer */}
        <View style={styles.statusBarSpacer} />

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuButton}
            onPress={onMenuPress}
            activeOpacity={0.7}
          >
            <Image source={THREE_DOT_ICON} style={styles.menuIcon} />
          </TouchableOpacity>
        </View>

        {/* Group Profile Section */}
        <View style={styles.profileSection}>
          {isCommunity ? (
            <View style={styles.groupAvatarCommunity}>
              {/* <Image
                source={COMMUNITY_ICON}
                style={styles.communityIconBackground}
                resizeMode="contain"
              /> */}
              <ImageBackground source={COMMUNITY_ICON} style={styles.communityIconBackground} imageStyle={{ zIndex: 1 }} >
                <View style={styles.houseShapeContainer}>
                  <View style={styles.housePhotoWrapper}>
                    {isValidImageUri(groupAvatar) ? (
                      <Image
                        source={{ uri: groupAvatar! }}
                        style={[styles.groupAvatarImage, {
                          width: '100%',
                          height: '100%',
                          borderRadius: verticalScale(0),
                          zIndex: 1,
                          borderTopLeftRadius: verticalScale(30),
                          borderTopRightRadius: verticalScale(30),
                          top: verticalScale(8)
                        }]}
                      />
                    ) : (
                      <Text style={[styles.groupAvatarText, { fontSize: moderateScale(30), marginBottom: verticalScale(10) }]}>
                        {groupName
                          .split(' ')
                          .map(word => word[0])
                          .join('')
                          .toUpperCase()
                          .substring(0, 2)}
                      </Text>
                    )}
                  </View>
                </View>
              </ImageBackground>

            </View>
          ) : (
            <View style={styles.groupAvatarCommunity}>
              {/* {isValidImageUri(groupAvatar) ? (
                <>
                  <View style={styles.groupAvatarSquare}>
                    <Image
                      source={{ uri: groupAvatar! }}
                      style={styles.groupAvatarImage}
                      resizeMode="cover"
                    />
                  </View>
                </>
              ) : (
                <Image
                  source={GROUP_ICON}
                  style={styles.communityIconBackground}
                  resizeMode="contain"
                />
              )} */}

              <View style={{
                overflow: 'hidden',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <LinearGradient colors={['#4CAF50', '#2196F3']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    width: scale(96),
                    height: scale(96),
                    borderRadius: 12,
                    marginRight: moderateScale(12),
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <View style={{ width: scale(90), height: scale(90), borderRadius: verticalScale(10), backgroundColor: '#364154', justifyContent: 'center', alignItems: 'center' }}>
                    {groupAvatar && (groupAvatar.startsWith('http') || groupAvatar.startsWith('https')) ? (
                      <>
                        <Image
                          source={{ uri: groupAvatar! }}
                          style={styles.groupAvatarImage}
                          resizeMode="cover"
                          onLoad={() => {
                            loadedAvatarRef.current = groupAvatar;
                            setIsAvatarLoading(false);
                          }}
                          onLoadEnd={() => setIsAvatarLoading(false)}
                          onError={() => setIsAvatarLoading(false)}
                        />
                        {isAvatarLoading && (
                          <ActivityIndicator
                            style={{ position: 'absolute' }}
                            color="#ffffff"
                          />
                        )}
                      </>
                    ) : (
                      <Image source={REQUEST_ICON} style={styles.groupIcon} resizeMode="contain" />
                    )}
                  </View>
                </LinearGradient>
              </View>
            </View>

          )}
          <Text style={styles.groupName}>{groupName}</Text>
        </View>

      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {isLoading ? (
          <View style={{ paddingVertical: 40 }}>
            <ActivityIndicator size="large" color="#ffffff" />
          </View>
        ) : (
          <>


            {/* Bio Section */}
            {groupStatus && (
              <View style={styles.bioSection}>
                <Text style={styles.bioLabel}>Bio</Text>
                <Text style={styles.bioText}>{groupStatus}</Text>
              </View>
            )}

            {/* Group Members Section */}
            <View style={styles.membersSection}>
              <Text style={styles.membersLabel}>
                {isCommunity ? 'Community Members' : 'Group Members'} ({members && Array.isArray(members) ? members.length : 0})
              </Text>
              <FlatList
                data={members && Array.isArray(members) ? members : []}
                renderItem={renderMember}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={() => (
                  <View style={styles.emptyMembersContainer}>
                    <Text style={styles.emptyMembersText}>No members found</Text>
                  </View>
                )}
              />
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default GroupInfoView;

