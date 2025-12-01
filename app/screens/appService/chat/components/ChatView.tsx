import React, { useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ListRenderItem,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import { BACK_GREY_ICON, THREE_DOT_ICON, USER_AVATAR_ICON, SHARE_ICON } from '../../../../theme/constantImages';

export interface ChatMessage {
  id: string;
  sender: 'me' | 'other';
  senderName: string;
  message: string;
  timestamp: string;
}

interface ChatViewProps {
  contactName: string;
  contactStatus: string;
  contactAvatar: string | null;
  messages: ChatMessage[];
  messageText: string;
  onBack: () => void;
  onMenuPress: () => void;
  onMessageTextChange: (text: string) => void;
  onSendMessage: () => void;
  onPlusPress: () => void;
  flatListRef?: any;
}

const ChatView: React.FC<ChatViewProps> = ({
  contactName,
  contactStatus,
  contactAvatar,
  messages,
  messageText,
  onBack,
  onMenuPress,
  onMessageTextChange,
  onSendMessage,
  onPlusPress,
  flatListRef,
}) => {
  const internalFlatListRef = useRef<any>(null);
  const listRef = flatListRef || internalFlatListRef;
  
  // Helper function to check if contactAvatar is a valid URI
  const isValidImageUri = (uri: string | null): boolean => {
    if (!uri || typeof uri !== 'string') return false;
    const trimmedUri = uri.trim();
    if (trimmedUri === '') return false;
    
    // Check if it's a valid URI pattern
    // Valid patterns: http://, https://, file://, content://, data:
    const validUriPatterns = [
      /^https?:\/\//i,        // http:// or https://
      /^file:\/\//i,           // file://
      /^content:\/\//i,        // content:// (Android)
      /^data:image\//i,        // data:image/ (base64)
    ];
    
    return validUriPatterns.some(pattern => pattern.test(trimmedUri));
  };
  
  // Render message item
  const renderMessage: ListRenderItem<ChatMessage> = useCallback(({ item }) => {
    const isMe = item.sender === 'me';
    
    return (
      <View style={[styles.messageItem, styles.messageLeft]}>
        <View style={styles.messageHeader}>
          <Text style={[
            styles.senderName,
            isMe ? styles.senderNameRight : styles.senderNameLeft
          ]}>
            {item.senderName}
          </Text>
          <Text style={styles.messageTimestamp}>{item.timestamp}</Text>
        </View>
        <View style={[
          styles.messageBubble,
          isMe ? styles.messageBubbleRight : styles.messageBubbleLeft
        ]}>
          <Text style={styles.messageText}>{item.message}</Text>
        </View>
      </View>
    );
  }, []);
  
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

          <View style={styles.headerProfileContainer}>
            <View style={styles.headerAvatar}>
              {isValidImageUri(contactAvatar) ? (
                <Image
                  source={{ uri: contactAvatar! }}
                  style={styles.headerAvatarImage}
                  resizeMode="cover"
                  onError={() => {
                    // Image failed to load, will show initials instead
                  }}
                />
              ) : (
                <Text style={styles.headerAvatarText}>
                  {contactName && contactName.trim() !== ''
                    ? contactName
                        .split(' ')
                        .map(word => word[0])
                        .join('')
                        .toUpperCase()
                        .substring(0, 2)
                    : 'AC'}
                </Text>
              )}
            </View>
            <View style={styles.headerInfo}>
              <Text style={styles.headerName} numberOfLines={1}>
                {contactName || 'Unknown'}
              </Text>
              <Text style={styles.headerStatus} numberOfLines={1}>
                {contactStatus || ''}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.menuButton}
            onPress={onMenuPress}
            activeOpacity={0.7}
          >
            <Image source={THREE_DOT_ICON} style={styles.menuIcon} />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Messages List */}
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <View style={styles.messagesContainer}>
          <FlatList
            ref={listRef}
            data={messages || []}
            renderItem={renderMessage}
            keyExtractor={(item) => item.id}
            contentContainerStyle={[
              styles.messagesList,
              (!messages || messages.length === 0) && styles.emptyMessagesList,
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={() => (
              <View style={styles.emptyMessagesContainer}>
                <Text style={styles.emptyMessagesText}>No messages yet</Text>
                <Text style={styles.emptyMessagesSubtext}>Start a conversation</Text>
              </View>
            )}
            onContentSizeChange={() => {
              if (messages && messages.length > 0) {
                listRef.current?.scrollToEnd({ animated: false });
              }
            }}
          />
        </View>

        {/* Input Container */}
        <SafeAreaView edges={['bottom']} style={{ backgroundColor: '#364154' }}>
          <View style={styles.inputContainer}>
            <TouchableOpacity
              style={styles.plusButton}
              onPress={onPlusPress}
              activeOpacity={0.7}
            >
              <Text style={styles.plusIcon}>+</Text>
            </TouchableOpacity>

            <TextInput
              style={styles.textInput}
              placeholder="Write something"
              placeholderTextColor="#9ca3af"
              value={messageText}
              onChangeText={onMessageTextChange}
              multiline
              maxLength={500}
            />

            <TouchableOpacity
              style={styles.sendButton}
              onPress={onSendMessage}
              activeOpacity={0.7}
              disabled={!messageText.trim()}
            >
              <Image
                source={SHARE_ICON}
                style={[styles.sendIcon, !messageText.trim() && { opacity: 0.5 }]}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default ChatView;

