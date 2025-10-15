import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { colors } from '../../../../theme/colors';
import { Fonts } from '../../../../theme/Fonts';
import Button from '../../../../components/Button';

interface WelcomeComponentProps {
  onGetStarted: () => void;
}

const WelcomeComponent: React.FC<WelcomeComponentProps> = ({ onGetStarted }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome to Pull</Text>
        <Text style={styles.subtitle}>Your journey starts here</Text>
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Get Started" onPress={onGetStarted} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: Fonts.fontSize32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: Fonts.fontSize16,
    color: '#B7C1CC',
    textAlign: 'center',
  },
  buttonContainer: {
    paddingBottom: 40,
  },
});

export default WelcomeComponent;

