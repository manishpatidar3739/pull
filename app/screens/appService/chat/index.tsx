import React, { useState, useCallback, useRef } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ChatView, { ChatMessage } from './components/ChatView';
import ChatMenuModal from './components/ChatMenuModal';
import { useNavigation, useRoute } from '@react-navigation/native';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';

const ChatScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const flatListRef = useRef<any>(null);

  // Get contact info from route params
  const routeParams = (route.params as any) || {};
  const contactName = routeParams.contactName || 'Jhon Edwert';
  const contactStatus = routeParams.contactStatus || '😘😘😘 Fall in Love';
  const contactAvatar = routeParams.contactAvatar || null;
  const contactId = routeParams.contactId || '';
  const isGroupChat = routeParams.isGroupChat || false; // Check if it's a group chat
  const groupId = routeParams.groupId || null;

  const [messageText, setMessageText] = useState('');
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'other',
      senderName: 'EMILY',
      message: 'Hey Jake 👋, did you finish the project report?',
      timestamp: '10:00 AM',
    },
    {
      id: '2',
      sender: 'me',
      senderName: 'ME',
      message: "Not yet, I'm still polishing the graphs. I'll send it tonight.",
      timestamp: '10:00 AM',
    },
    {
      id: '3',
      sender: 'other',
      senderName: 'EMILY',
      message: 'Cool, just make sure it\'s in before midnight.',
      timestamp: '10:00 AM',
    },
  ]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleMenuPress = useCallback(() => {
    setMenuModalVisible(true);
  }, []);

  const handleCloseMenuModal = useCallback(() => {
    setMenuModalVisible(false);
  }, []);

  // Menu action handlers for Group Chat
  const handleGroupInfo = useCallback(() => {
    console.log('Group Info pressed');
    // @ts-ignore
    navigation.navigate('GroupInfo', {
      groupId: groupId,
      groupName: contactName,
      groupStatus: contactStatus,
      groupAvatar: contactAvatar,
    });
  }, [navigation, groupId, contactName, contactStatus, contactAvatar]);

  const handleSearch = useCallback(() => {
    console.log('Search pressed');
    showCustomAlertMessage('Info', 'Search in chat feature coming soon', 'info');
  }, []);

  const handleAddMembers = useCallback(() => {
    console.log('Add Members pressed');
    // @ts-ignore
    navigation.navigate('NewGroup', {
      existingGroupId: groupId,
      isAddingMembers: true,
    });
  }, [navigation, groupId]);

  const handleClearChat = useCallback(() => {
    console.log('Clear Chat pressed');
    showCustomAlertMessage('Info', 'Clear chat feature coming soon', 'info');
    // TODO: Implement clear chat functionality
  }, []);

  const handleLeaveGroup = useCallback(() => {
    console.log('Leave Group pressed');
    showCustomAlertMessage('Info', 'Leave group feature coming soon', 'info');
    // TODO: Implement leave group functionality
  }, []);

  // Menu action handlers for 1-1 Chat
  const handleViewProfile = useCallback(() => {
    console.log('View Profile pressed');
    // @ts-ignore
    navigation.navigate('OtherUserPofile', {
      userId: contactId,
      userName: contactName,
    });
  }, [navigation, contactId, contactName]);

  const handleBlockUser = useCallback(() => {
    console.log('Block User pressed');
    showCustomAlertMessage('Info', 'Block user feature coming soon', 'info');
    // TODO: Implement block user functionality
  }, []);

  const handleMessageTextChange = useCallback((text: string) => {
    setMessageText(text);
  }, []);

  const handleSendMessage = useCallback(() => {
    if (!messageText.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'me',
      senderName: 'ME',
      message: messageText.trim(),
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setMessageText('');

    // Scroll to bottom after sending
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messageText]);

  const handlePlusPress = useCallback(() => {
    console.log('Plus pressed - attach media');
    // TODO: Show attachment options
  }, []);

  // Message long press handlers
  const handleMessageLongPress = useCallback((message: ChatMessage) => {
    console.log('Message long pressed:', message.id);
  }, []);

  const handleCopyMessage = useCallback((message: ChatMessage) => {
    console.log('Copy message:', message.id);
    // TODO: Implement copy to clipboard
    // showCustomAlertMessage('Success', 'Message copied to clipboard', 'success');
  }, []);

  const handleForwardMessage = useCallback((message: ChatMessage) => {
    console.log('Forward message:', message.id);
    showCustomAlertMessage('Info', 'Forward message feature coming soon', 'info');
  }, []);

  const handleDeleteMessage = useCallback((message: ChatMessage) => {
    console.log('Delete message:', message.id);
    setMessages((prev) => prev.filter((msg) => msg.id !== message.id));
    // showCustomAlertMessage('Success', 'Message deleted', 'success');
  }, []);

  const handleReplyMessage = useCallback((message: ChatMessage) => {
    console.log('Reply to message:', message.id);
    // TODO: Implement reply functionality
    showCustomAlertMessage('Info', 'Reply feature coming soon', 'info');
  }, []);

  const handleStarMessage = useCallback((message: ChatMessage) => {
    console.log('Star message:', message.id);
    // showCustomAlertMessage('Success', 'Message starred', 'success');
  }, []);

  const handlePinMessage = useCallback((message: ChatMessage) => {
    console.log('Pin message:', message.id);
    // showCustomAlertMessage('Success', 'Message pinned', 'success');
  }, []);

  const handleInfoMessage = useCallback((message: ChatMessage) => {
    console.log('Info message:', message.id);
    showCustomAlertMessage('Info', `Message sent at ${message.timestamp}`, 'info');
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.safeArea}>
          <ChatView
            contactName={contactName}
            contactStatus={contactStatus}
            contactAvatar={contactAvatar}
            messages={messages}
            messageText={messageText}
            onBack={handleBack}
            onMenuPress={handleMenuPress}
            onMessageTextChange={handleMessageTextChange}
            onSendMessage={handleSendMessage}
            onPlusPress={handlePlusPress}
            flatListRef={flatListRef}
            onMessageLongPress={handleMessageLongPress}
            onCopyMessage={handleCopyMessage}
            onForwardMessage={handleForwardMessage}
            onDeleteMessage={handleDeleteMessage}
            onReplyMessage={handleReplyMessage}
            onStarMessage={handleStarMessage}
            onPinMessage={handlePinMessage}
            onInfoMessage={handleInfoMessage}
          />

          {/* Chat Menu Modal */}
          <ChatMenuModal
            visible={menuModalVisible}
            onClose={handleCloseMenuModal}
            isGroupChat={isGroupChat}
            onGroupInfo={isGroupChat ? handleGroupInfo : undefined}
            onSearch={isGroupChat ? handleSearch : undefined}
            onAddMembers={isGroupChat ? handleAddMembers : undefined}
            onClearChat={handleClearChat}
            onLeaveGroup={isGroupChat ? handleLeaveGroup : undefined}
            onViewProfile={!isGroupChat ? handleViewProfile : undefined}
            onBlockUser={!isGroupChat ? handleBlockUser : undefined}
          />
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#022D5B',
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
});

export default ChatScreen;

