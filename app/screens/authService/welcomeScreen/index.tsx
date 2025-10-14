import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import WelcomeComponent from './components/WelcomeComponent';
import { colors } from '../../../theme/colors';

const WelcomeScreen = ({ navigation }: any) => {
  const handleGetStarted = () => {
    navigation.navigate('SignIn');
  };

  return (
    <SafeAreaView style={styles.container}>
      <WelcomeComponent onGetStarted={handleGetStarted} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.commonThemeColor,
  },
});

export default WelcomeScreen;

