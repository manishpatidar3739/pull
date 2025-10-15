import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
} from 'react-native';
import {
  TOTAL_VOTE_ICON,
  PUBLIC_AGREEMENT_ICON,
  PUBLIC_DISAGREEMENT_ICON,
  TOTAL_SENDS_ICON,
  TOTAL_FAVORITES_ICON,
  TOTAL_COMMENTS_ICON,
} from '../../../../theme/constantImages';
import { styles } from './infoModalStyles';

interface StatsInfoModalProps {
  visible: boolean;
  onClose: () => void;
}

const StatsInfoModal: React.FC<StatsInfoModalProps> = ({ visible, onClose }) => {
  const statsInfo = [
    {
      icon: TOTAL_VOTE_ICON,
      title: 'Total votes cast',
      description: 'How many times you have voted (Feed Pulls and message pulls)',
    },
    {
      icon: PUBLIC_AGREEMENT_ICON,
      title: 'Public Agreement',
      description: 'How many times you were in the majority (at the time that you casted your vote)',
    },
    {
      icon: PUBLIC_DISAGREEMENT_ICON,
      title: 'Public Disagreement',
      description: 'How many times you were in the minority (at the time that you casted your vote)',
    },
    {
      icon: TOTAL_SENDS_ICON,
      title: 'Total Sends',
      description: 'Total amount of times your Pulls have been sent',
    },
    {
      icon: TOTAL_FAVORITES_ICON,
      title: 'Total Favorites',
      description: 'Total amount of times your Pulls have been favorited',
    },
    {
      icon: TOTAL_COMMENTS_ICON,
      title: 'Total Comments Received',
      description: 'Total amount of comments on all of your Pulls',
    },
  ];

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity 
          style={styles.modalContainer}
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>My Stats Information</Text>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeIcon}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Content */}
          <ScrollView 
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {statsInfo.map((stat, index) => (
              <View key={index} style={styles.statItem}>
                <View style={styles.iconContainer}>
                  <Image source={stat.icon} style={styles.statIconImage} />
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.statTitle}>{stat.title}</Text>
                  <Text style={styles.statDescription}>{stat.description}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default StatsInfoModal;

