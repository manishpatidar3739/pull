import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import HomeView from './components/HomeView';
import Header from '../../../components/Header';
import { colors } from '../../../theme/colors';

const HomeScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <Header title="Home" showBackButton={false} />
      <HomeView />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.commonThemeColor,
  },
});

export default HomeScreen;

