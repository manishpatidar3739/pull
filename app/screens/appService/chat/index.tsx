import React, { useState, useCallback, useRef } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ChatView, { ChatMessage } from './components/ChatView';
import { useNavigation, useRoute } from '@react-navigation/native';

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

  const [messageText, setMessageText] = useState('');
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
    console.log('Menu pressed');
    // TODO: Show chat menu (block, delete, etc.)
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

