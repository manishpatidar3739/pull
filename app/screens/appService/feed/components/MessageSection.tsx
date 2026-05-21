import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, FlatList, ListRenderItem, useWindowDimensions, ActivityIndicator, ScrollView, ImageBackground } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { SEARCH_ICON, CHART_ICON, USER_AVATAR_ICON, BOTTOM_PLUS_ICON, PIN_ICON, REQUEST_ICON, COMMUNITY_ICON, CHAT_TAB_GROUP_ICON, NEW_COMMUNITY_ICON, GROUP_ICON } from '../../../../theme/constantImages';
import { moderateScale, scale, verticalScale } from '../../../../utils/scale';

export interface Message {
  id: string;
  name: string;
  status: string; // Status/bio text with emojis
  avatar: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  isPinned?: boolean;
  unreadCount?: number;
  type?: 'user' | 'group' | 'community'; // Conversation type
  messageType?: 'text' | 'poll' | 'photo' | 'attachment';
  otherUserId?: string; // For direct chats, the ID of the other user
  subGroups?: string[]; // For communities, names of groups within it
  rawTimestamp?: string | number;
}

interface MessageSectionProps {
  pinnedMessages: Message[];
  conversations: Message[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onPlusPress?: () => void;
  onConversationPress?: (item: Message) => void;
  onPinnedPress?: (item: Message) => void;
  onConversationLongPress?: (item: Message) => void;
  isLoading?: boolean;
}

const MessageSection: React.FC<MessageSectionProps> = ({
  pinnedMessages,
  conversations,
  searchQuery,
  onSearchChange,
  onPlusPress,
  onConversationPress,
  onPinnedPress,
  onConversationLongPress,
  isLoading = false,
}) => {
  const getInitials = (name: string) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .filter(word => word.length > 0)
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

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

  const renderPinnedItem = ({ item }: { item: Message }) => {
    const isGroup = item.type === 'group' || item.type === 'community';

    const renderPinnedAvatar = () => {
      const isSquare = item.type === 'group';

      if (item.type === 'community') {
        const size = scale(50);
        return (
          <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
            <Image
              source={COMMUNITY_ICON}
              style={{ width: size, height: size, position: 'absolute' }}
              resizeMode="contain"
            />
            <View style={styles.houseShapeContainerMedium}>
              <View style={styles.housePhotoWrapper}>
                {isValidImageUri(item.avatar) ? (
                  <Image
                    source={{ uri: item.avatar }}
                    style={styles.houseAvatarImageMedium}
                    resizeMode="cover"
                  />
                ) : (
                  <Text style={[styles.conversationAvatarText, { fontSize: moderateScale(16), marginTop: verticalScale(10) }]}>
                    {getInitials(item.name)[0]}
                  </Text>
                )}
              </View>
              <View style={[styles.houseCornerBlocker, styles.houseCornerLeftMedium]} />
              <View style={[styles.houseCornerBlocker, styles.houseCornerRightMedium]} />
            </View>
          </View>
        );
      }

      const gradientStyle = isSquare
        ? styles.pinnedAvatarGradientSquare
        : styles.pinnedAvatarGradient;

      const avatarStyle = isSquare
        ? styles.pinnedAvatarSquare
        : styles.pinnedAvatar;

      return (
        <LinearGradient
          colors={['#4CAF50', '#2196F3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={gradientStyle}
        >
          <View style={avatarStyle}>
            {item.avatar && (item.avatar.startsWith('http') || item.avatar.startsWith('https')) ? (
              <Image
                source={{ uri: item.avatar }}
                style={{ width: '100%', height: '100%', borderRadius: isSquare ? 8 : 999 }}
                resizeMode="cover"
              />
            ) : (
              item.type === 'group' ? (
                <Image source={REQUEST_ICON} style={styles.groupIcon} resizeMode="contain" />
              ) : (
                <Text style={styles.pinnedAvatarText}>{getInitials(item.name)}</Text>
              )
            )}
          </View>
        </LinearGradient>
      );
    };

    return (
      <TouchableOpacity
        onPress={() => onPinnedPress?.(item) || onConversationPress?.(item)}
        onLongPress={() => onConversationLongPress?.(item)}
        activeOpacity={0.7}
      >
        <View style={styles.pinnedAvatarContainer}>
          <View style={styles.pinnedAvatarWrapper}>
            {renderPinnedAvatar()}
            {item.unreadCount && item.unreadCount > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadBadgeText}>{item.unreadCount}</Text>
              </View>
            )}
          </View>
          <Text style={styles.pinnedName} numberOfLines={1}>{item.name}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderConversationItem: ListRenderItem<Message> = ({ item }) => {
    const isSharedPoll = item.message === 'Shared a poll' || item.message?.startsWith('Poll: ');
    const isPhotoMessage = item.messageType === 'photo';
    const conversationType = item.type || 'user';

    // Render different avatar shapes based on type
    const renderAvatar = () => {
      const isSquare = conversationType === 'group';

      if (conversationType === 'community') {
        const size = scale(40);
        return (
          <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
            {/* <Image
              source={COMMUNITY_ICON}
              style={{ width: size, height: size, position: 'absolute' }}
              resizeMode="contain"
            />
            <View style={styles.houseShapeContainerSmall}>
              <View style={styles.housePhotoWrapper}>
                {isValidImageUri(item.avatar) ? (
                  <Image
                    source={{ uri: item.avatar }}
                    style={styles.houseAvatarImage}
                    resizeMode="cover"
                  />
                ) : (
                  <Text style={[styles.conversationAvatarText, { fontSize: moderateScale(10), marginBottom: verticalScale(10) }]}>
                    {item.name
                      .split(' ')
                      .map(word => word[0])
                      .join('')
                      .toUpperCase()
                      .substring(0, 2)}
                  </Text>
                )}
              </View>
            </View> */}

            <ImageBackground source={COMMUNITY_ICON} style={{
              width: scale(45),
              height: scale(45),
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1
            }} imageStyle={{ zIndex: 1 }} >
              <View style={styles.houseShapeContainer}>
                <View style={styles.housePhotoWrapper}>
                  {isValidImageUri(item.avatar) ? (
                    <Image
                      source={{ uri: item.avatar }}
                      style={[styles.houseAvatarImage, {
                        width: verticalScale(40),
                        height: verticalScale(30),
                        borderRadius: verticalScale(0),
                        zIndex: 1,
                        borderTopLeftRadius: verticalScale(10),
                        borderTopRightRadius: verticalScale(10),
                      }]}
                    />
                  ) : (
                    <Text style={[styles.conversationAvatarText, { marginBottom: verticalScale(8), fontSize: verticalScale(12) }]}>
                      {item.name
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
        );
      }

      const gradientStyle = isSquare
        ? styles.conversationAvatarGradientSquare
        : styles.conversationAvatarGradient;

      const avatarStyle = isSquare
        ? styles.conversationAvatarSquare
        : styles.conversationAvatar;

      return (
        <LinearGradient
          colors={['#4CAF50', '#2196F3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={gradientStyle}
        >
          <View style={avatarStyle}>
            {item.avatar && (item.avatar.startsWith('http') || item.avatar.startsWith('https')) ? (
              <Image
                source={{ uri: item.avatar }}
                style={{ width: '100%', height: '100%', borderRadius: conversationType === 'group' ? 8 : 999 }}
                resizeMode="cover"
              />
            ) : (
              conversationType === 'group' ? (
                <Image source={REQUEST_ICON} style={styles.groupIcon} resizeMode="contain" />
              ) : (
                <Text style={styles.conversationAvatarText}>{getInitials(item.name)}</Text>
              )
            )}
          </View>
        </LinearGradient>
      );
    };

    return (
      <TouchableOpacity
        style={styles.conversationItem}
        activeOpacity={0.7}
        onPress={() => onConversationPress?.(item)}
        onLongPress={() => onConversationLongPress?.(item)}
      >
        <View style={{ width: '15%', alignItems: 'center', justifyContent: 'center' }}>
          {renderAvatar()}
        </View>

        <View style={{ width: '85%', paddingLeft: moderateScale(10) }}>
          <View style={styles.conversationContent}>
            <View style={styles.conversationHeader}>
              <View style={styles.conversationNameContainer}>
                <Text style={[styles.conversationName, !item.isRead && styles.conversationNameUnread]}>{item.name}</Text>
                {item.status && <Text style={styles.conversationStatus}>{item.status}</Text>}
              </View>
              <Text style={styles.conversationTimestamp}>{item.timestamp}</Text>
            </View>

            <View style={styles.conversationMessageContainer}>
              {isSharedPoll ? (
                <>
                  <Image source={CHART_ICON} style={styles.chartIcon} resizeMode="contain" />
                  <Text style={styles.conversationMessage} numberOfLines={3}>{item.message}</Text>
                </>
              ) : isPhotoMessage ? (
                <>
                  <Image source={CHAT_TAB_GROUP_ICON} style={styles.chartIcon} resizeMode="contain" />
                  <Text style={[styles.conversationMessage, !item.isRead && styles.conversationMessageUnread]} numberOfLines={1}>
                    {item.message || 'Photo'}
                  </Text>
                </>
              ) : (
                <Text style={[styles.conversationMessage, !item.isRead && styles.conversationMessageUnread]} numberOfLines={3}>
                  {item.message}
                </Text>
              )}
              {!item.isRead && (
                <View style={[styles.statusDot, styles.statusDotUnread]} />
              )}
            </View>
          </View>
        </View>


      </TouchableOpacity>
    );
  };

  const filteredPinned = pinnedMessages.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredConversations = conversations.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.messageContainer}>
      {/* Search Bar */}
      <View style={styles.messageSearchContainer}>
        <View style={styles.messageSearchBar}>
          <Image source={SEARCH_ICON} style={styles.messageSearchIcon} />
          <TextInput
            style={styles.messageSearchInput}
            placeholder="Search"
            placeholderTextColor="#677489"
            value={searchQuery}
            onChangeText={onSearchChange}
          />
        </View>
        <TouchableOpacity style={styles.messagePlusButton} activeOpacity={0.7} onPress={onPlusPress}>
          <Text style={{ color: "#97A3B6", fontSize: verticalScale(15) }}>+</Text>

        </TouchableOpacity>
      </View>
      <View style={{
        height: 1,
        backgroundColor: '#3a4a5c',
        marginBottom: verticalScale(10),
        width: '100%'
      }} />


      {/* Pinned Section */}
      {filteredPinned && filteredPinned.length > 0 && (
        <>
          <View style={styles.pinnedSection}>
            <View style={styles.pinnedHeader}>
              <Image source={PIN_ICON} style={styles.pinnedIcon} resizeMode="contain" />
              <Text style={styles.pinnedLabel}>Pinned</Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.pinnedList}
            >
              {filteredPinned.map((item) => (
                <React.Fragment key={item.id}>
                  {renderPinnedItem({ item })}
                </React.Fragment>
              ))}
            </ScrollView>
          </View>
          <View style={{
            height: 1,
            backgroundColor: '#3a4a5c',
            marginBottom: verticalScale(10),
            width: '100%'
          }} />
        </>
      )}


      {/* Conversations List */}
      {isLoading && (!filteredConversations || filteredConversations.length === 0) && searchQuery === '' ? (
        <View style={[styles.conversationsList, styles.emptyConversationsList]}>
          <ActivityIndicator size="large" color="#FFFFFF" />
        </View>
      ) : (
        <FlatList
          data={filteredConversations && Array.isArray(filteredConversations) ? filteredConversations : []}
          renderItem={renderConversationItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            styles.conversationsList,
            (!filteredConversations || filteredConversations.length === 0) && styles.emptyConversationsList,
          ]}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => (
            <View style={styles.emptyConversationsContainer}>
              <Text style={styles.emptyConversationsText}>
                {searchQuery !== '' ? 'No results found' : 'No conversations yet'}
              </Text>
              <Text style={styles.emptyConversationsSubtext}>
                {searchQuery !== '' ? `No matches for "${searchQuery}"` : 'Start a new conversation'}
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default MessageSection;
