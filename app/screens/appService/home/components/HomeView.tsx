import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import { Fonts } from '../../../../theme/Fonts';

const HomeView = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      <Text style={styles.subtitle}>Welcome to your home!</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.commonThemeColor,
  },
  title: {
    fontSize: Fonts.fontSize24,
    fontWeight: 'bold',
    color: colors.blackColorCode,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: Fonts.fontSize16,
    color: colors.primaryTextColor,
  },
});

export default HomeView;

