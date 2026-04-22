import React from 'react';
import { ScrollView, Text, StyleSheet, ViewStyle } from 'react-native';
import { Fonts } from '../theme/Fonts';

interface AboutPullContentProps {
  style?: ViewStyle;
}

const AboutPullContent: React.FC<AboutPullContentProps> = ({ style }) => {
  return (
    <ScrollView
      style={[styles.container, style]}
      showsVerticalScrollIndicator={true}
      nestedScrollEnabled={true}
    >
      <Text style={styles.title}>About Pull</Text>
      
      <Text style={styles.paragraph}>
        Pull is a social polling platform built around bold, thought-provoking questions that spark real opinions. Users create and vote on polls with 2–4 answer choices, designed for quick decisions and meaningful engagement. The twist: results and comments are hidden until you vote, ensuring every response is authentic and uninfluenced. From a personalized, algorithm-driven feed to features like the My Stats and the daily “Pull of the Day,” Pull turns simple questions into real-time conversations—where your voice leads, not follows.
      </Text>

      <Text style={styles.paragraph}>
        What sets Pull apart is its ability to move conversations beyond the screen. Every question is designed to be more than just a tap—it’s a starting point. The goal isn’t just engagement in-app, but discussion in real life: debates with friends, group chats that spill into real conversations, and moments where opinions actually matter. Pull transforms everyday questions into social currency, giving people a reason to talk, disagree, and connect in a way that feels natural, immediate, and unfiltered.
      </Text>

      <Text style={styles.paragraph}>
        So next time you’re stuck, debating, or just curious—Pull it. Arguing with friends? Pull it. Can’t decide where to eat? Pull it. Debating going out or staying in? Pull it. Want to test a take, settle a bet, or see where people stand? Pull it. Whether it’s serious, trivial, or somewhere in between, Pull gives you a way to turn any moment into a lunch period debate—because every opinion deserves to be heard.
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    fontFamily: Fonts.bold,
    color: '#ffffff',
    marginBottom: 20,
    marginTop: 10,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: Fonts.regular,
    color: '#9ca3af',
    marginBottom: 20,
  },
});

export default AboutPullContent;
