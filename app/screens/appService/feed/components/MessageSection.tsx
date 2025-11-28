import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, FlatList, ListRenderItem, useWindowDimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { SEARCH_ICON, CHART_ICON, USER_AVATAR_ICON, BOTTOM_PLUS_ICON, PIN_ICON, REQUEST_ICON } from '../../../../theme/constantImages';
import { verticalScale } from '../../../../utils/scale';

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
}

interface MessageSectionProps {
  // Add props as needed for message section
}

const MessageSection: React.FC<MessageSectionProps> = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data - in real app, this would come from API
  const pinnedMessages: Message[] = [
    {
      id: 'pinned-1',
      name: 'Alex Chen',
      status: '',
      avatar: 'A',
      message: '',
      timestamp: '',
      isRead: false,
      isPinned: true,
      unreadCount: 1,
    },
    {
      id: 'pinned-2',
      name: 'College F..',
      status: '',
      avatar: 'CF',
      message: '',
      timestamp: '',
      isRead: false,
      isPinned: true,
      unreadCount: 1,
    },
    {
      id: 'pinned-3',
      name: 'Sarah will..',
      status: '',
      avatar: 'S',
      message: '',
      timestamp: '',
      isRead: false,
      isPinned: true,
      unreadCount: 1,
    },
    {
      id: 'pinned-4',
      name: 'Mike Joh..',
      status: '',
      avatar: 'M',
      message: '',
      timestamp: '',
      isRead: false,
      isPinned: true,
      unreadCount: 1,
    },
  ];

  const conversations: Message[] = [
    {
      id: '1',
      name: 'Alex Chen',
      status: '😟',
      avatar: 'A',
      message: 'Shared a poll',
      timestamp: '12:00 PM',
      isRead: false,
      type: 'user',
    },
    {
      id: '2',
      name: 'Sarah Willsom',
      status: '😘',
      avatar: 'S',
      message: 'Shared a poll',
      timestamp: '2d ago',
      isRead: false,
      type: 'user',
    },
    {
      id: '3',
      name: 'College Group',
      status: '',
      avatar: 'CG',
      message: 'Anyone up for lunch?',
      timestamp: '5w ago',
      isRead: true,
      type: 'group',
    },
    {
      id: '4',
      name: 'Pull Communities Name',
      status: '',
      avatar: 'PC',
      message: 'Shared a poll',
      timestamp: '99w ago',
      isRead: true,
      type: 'community',
    },
  ];

  const renderPinnedItem = ({ item }: { item: Message }) => (
    <View style={styles.pinnedAvatarContainer}>
      <View style={styles.pinnedAvatarWrapper}>
        <LinearGradient
          colors={['#4CAF50', '#2196F3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.pinnedAvatarGradient}
        >
          <View style={styles.pinnedAvatar}>
            <Text style={styles.pinnedAvatarText}>{item.avatar}</Text>
          </View>
        </LinearGradient>
        {item.unreadCount && item.unreadCount > 0 && (
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadBadgeText}>{item.unreadCount}</Text>
          </View>
        )}
      </View>
      <Text style={styles.pinnedName} numberOfLines={1}>{item.name}</Text>
    </View>
  );

  const renderConversationItem: ListRenderItem<Message> = ({ item }) => {
    const isSharedPoll = item.message === 'Shared a poll';
    const conversationType = item.type || 'user';
    
    const getInitials = (name: string) => {
      return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
    };

    // Render different avatar shapes based on type
    const renderAvatar = () => {
      if (conversationType === 'community') {
        // House shape only with gradient border
        return (
       
            <View style={styles.houseShapeContainer}>
              <View style={styles.houseRoof} />
              <View style={styles.houseBody} />
            </View>
        );
      }

      const gradientStyle = conversationType === 'group' 
        ? styles.conversationAvatarGradientSquare
        : styles.conversationAvatarGradient;
      
      const avatarStyle = conversationType === 'group'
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
            {conversationType === 'group' ? (
              <Image source={REQUEST_ICON} style={styles.groupIcon} resizeMode="contain" />
            ) : (
              <Text style={styles.conversationAvatarText}>{getInitials(item.name)}</Text>
            )}
          </View>
        </LinearGradient>
      );
    };

    return (
      <TouchableOpacity style={styles.conversationItem} activeOpacity={0.7}>
        <View style={styles.conversationAvatarContainer}>
          {renderAvatar()}
        </View>
        
        <View style={styles.conversationContent}>
          <View style={styles.conversationHeader}>
            <View style={styles.conversationNameContainer}>
              <Text style={styles.conversationName}>{item.name}</Text>
              {item.status && <Text style={styles.conversationStatus}>{item.status}</Text>}
            </View>
            <Text style={styles.conversationTimestamp}>{item.timestamp}</Text>
          </View>
          
          <View style={styles.conversationMessageContainer}>
            {isSharedPoll ? (
              <>
                <Image source={CHART_ICON} style={styles.chartIcon} resizeMode="contain" />
                <Text style={styles.conversationMessage}>{item.message}</Text>
              </>
            ) : (
              <Text style={styles.conversationMessage}>{item.message}</Text>
            )}
          </View>
        </View>
        
        <View style={[styles.statusDot, item.isRead ? styles.statusDotRead : styles.statusDotUnread]} />
      </TouchableOpacity>
    );
  };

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
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity style={styles.messagePlusButton} activeOpacity={0.7}>
          <Text style={{color:"#97A3B6",fontSize:verticalScale(15)}}>+</Text>

        </TouchableOpacity>
      </View>
      <View style={{
          height: 1,
          backgroundColor: '#3a4a5c',
          marginBottom: verticalScale(10),
          width:'100%'
      }} />


      {/* Pinned Section */}
      <View style={styles.pinnedSection}>
        <View style={styles.pinnedHeader}>
          <Image source={PIN_ICON} style={styles.pinnedIcon} resizeMode="contain" />
          <Text style={styles.pinnedLabel}>Pinned</Text>
        </View>
        <FlatList
          data={pinnedMessages}
          renderItem={renderPinnedItem}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pinnedList}
        />
      </View>
      <View style={{
          height: 1,
          backgroundColor: '#3a4a5c',
          marginBottom: verticalScale(10),
          width:'100%'
      }} />

      {/* Conversations List */}
      <FlatList
        data={conversations}
        renderItem={renderConversationItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.conversationsList}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default MessageSection;
