import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import { Fonts } from '../../../../theme/Fonts';
import Button from '../../../../components/Button';

interface ProfileViewProps {
  onLogout: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ onLogout }) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Manage your account</Text>
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Logout" onPress={onLogout} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.commonThemeColor,
    paddingHorizontal: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  buttonContainer: {
    paddingBottom: 40,
  },
});

export default ProfileView;

