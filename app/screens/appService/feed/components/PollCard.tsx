import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import { Fonts } from '../../../../theme/Fonts';

interface PollOption {
  id: string;
  text: string;
}

interface PollCardProps {
  userId: string;
  userName: string;
  question: string;
  options: PollOption[];
  votes: number;
  comments: number;
  shares: number;
  isFavorite?: boolean;
}

const PollCard: React.FC<PollCardProps> = ({
  userId,
  userName,
  question,
  options,
  votes,
  comments,
  shares,
  isFavorite = false,
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [favorite, setFavorite] = useState(isFavorite);

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{userName.charAt(0).toUpperCase()}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => setFavorite(!favorite)}>
          <Text style={styles.star}>{favorite ? '★' : '☆'}</Text>
        </TouchableOpacity>
      </View>

      {/* Question */}
      <Text style={styles.question}>{question}</Text>

      {/* Options */}
      <View style={styles.optionsContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={styles.option}
            onPress={() => setSelectedOption(option.id)}
          >
            <View style={[styles.radio, selectedOption === option.id && styles.radioSelected]}>
              {selectedOption === option.id && <View style={styles.radioInner} />}
            </View>
            <Text style={styles.optionText}>{option.text}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Stats */}
      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statIcon}>📊</Text>
          <Text style={styles.statText}>{votes.toLocaleString()}</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statIcon}>💬</Text>
          <Text style={styles.statText}>{comments}</Text>
          <Text style={styles.statIcon}>🔺</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statIcon}>✈️</Text>
          <Text style={styles.statText}>{shares}</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.moreIcon}>⋮</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 18,
    fontFamily: Fonts.medium,
  },
  star: {
    fontSize: 24,
    color: '#4a9eff',
  },
  question: {
    color: '#ffffff',
    fontSize: 17,
    fontFamily: Fonts.regular,
    lineHeight: 24,
    marginBottom: 20,
  },
  optionsContainer: {
    marginBottom: 20,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#3a3a3a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ffffff',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    borderColor: '#4a9eff',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4a9eff',
  },
  optionText: {
    color: '#ffffff',
    fontSize: 15,
    fontFamily: Fonts.regular,
    flex: 1,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statIcon: {
    fontSize: 16,
  },
  statText: {
    color: '#999999',
    fontSize: 14,
    fontFamily: Fonts.regular,
  },
  moreIcon: {
    color: '#999999',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default PollCard;











