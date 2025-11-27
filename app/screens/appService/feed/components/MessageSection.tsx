import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';

interface MessageSectionProps {
  // Add props as needed for message section
}

const MessageSection: React.FC<MessageSectionProps> = () => {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateText}>Message content will appear here</Text>
    </View>
  );
};

export default MessageSection;

