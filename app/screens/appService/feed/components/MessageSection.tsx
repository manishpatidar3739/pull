import React, { useContext, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, FlatList, ListRenderItem, useWindowDimensions, ActivityIndicator, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { SEARCH_ICON, CHART_ICON, USER_AVATAR_ICON, BOTTOM_PLUS_ICON, PIN_ICON, REQUEST_ICON, COMMUNITY_ICON, CHAT_TAB_GROUP_ICON, NEW_COMMUNITY_ICON } from '../../../../theme/constantImages';
import { moderateScale, scale, verticalScale } from '../../../../utils/scale';
import { UserContext } from '../../../../utils/UserContext';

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
  const { setUnreadMessagesCount }: any = useContext(UserContext);

  // Keep unread badge in sync with what the user sees in the list.
  useEffect(() => {
    if (typeof setUnreadMessagesCount !== 'function') return;

    const allItems = [...(pinnedMessages || []), ...(conversations || [])];
    const byId = new Map<string, Message>();
    for (const item of allItems) {
      if (!item?.id) continue;
      byId.set(String(item.id), item);
    }

    const unread = Array.from(byId.values()).filter((item) => !item.isRead).length;
    setUnreadMessagesCount(unread);
  }, [pinnedMessages, conversations, setUnreadMessagesCount]);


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

  const renderPinnedItem = ({ item }: { item: Message }) => {
    const isGroup = item.type === 'group' || item.type === 'community';

    const renderPinnedAvatar = () => {
      const isSquare = item.type === 'group'; // Only groups use the square gradient now

      if (item.type === 'community') {
        const size = scale(50);
        return (
          <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
            <Image
              source={NEW_COMMUNITY_ICON}
              style={{ width: size, height: size }}
              resizeMode="contain"
            />
            <View style={{ position: 'absolute', top: '30%', justifyContent: 'center', alignItems: 'center', width: '100%', height: '70%' }}>
              <Text style={[styles.pinnedAvatarText, { fontSize: moderateScale(16), fontWeight: '700' }]}>
                {getInitials(item.name)[0]}
              </Text>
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

      const borderRadiusValue = isSquare ? 8 : 999;

      return (
        <LinearGradient
          colors={['#4CAF50', '#2196F3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={gradientStyle}
        >
          <View style={avatarStyle}>
            {item.type === 'group' && (!item.avatar || (!item.avatar.startsWith('http') && !item.avatar.startsWith('https'))) ? (
              <Image source={REQUEST_ICON} style={styles.groupIcon} resizeMode="contain" />
            ) : (
              item.avatar && (item.avatar.startsWith('http') || item.avatar.startsWith('https')) ? (
                <Image
                  source={{ uri: item.avatar }}
                  style={{ width: '100%', height: '100%', borderRadius: borderRadiusValue }}
                  resizeMode="cover"
                />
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
    const conversationType = item.type || 'user';

    // Render different avatar shapes based on type
    const renderAvatar = () => {
      const isSquare = conversationType === 'group';

      if (conversationType === 'community') {
        const size = scale(40);
        return (
          <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
            <Image
              source={COMMUNITY_ICON}
              style={{ width: size, height: size }}
              resizeMode="contain"
            />
            <View style={{ position: 'absolute', top: '30%', justifyContent: 'center', alignItems: 'center', width: '100%', height: '70%' }}>
              <Text style={[styles.conversationAvatarText, { fontSize: moderateScale(15), }]}>
                {getInitials(item.name)[0]}
              </Text>
            </View>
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
            {conversationType === 'group' && (!item.avatar || (!item.avatar.startsWith('http') && !item.avatar.startsWith('https'))) ? (
              <Image source={REQUEST_ICON} style={styles.groupIcon} resizeMode="contain" />
            ) : (
              item.avatar && (item.avatar.startsWith('http') || item.avatar.startsWith('https')) ? (
                <Image
                  source={{ uri: item.avatar }}
                  style={{ width: '100%', height: '100%', borderRadius: conversationType === 'group' ? 8 : 999 }}
                  resizeMode="cover"
                />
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
        <View style={styles.conversationAvatarContainer}>
          {renderAvatar()}
        </View>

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
