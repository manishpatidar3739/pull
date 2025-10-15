import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export const navigationStyles = StyleSheet.create({
  headerStyle: {
    backgroundColor: colors.commonWhiteColor,
  },
  headerTitleStyle: {
    fontWeight: '600',
    color: colors.blackColorCode,
  },
});

// Navigation options (not styles)
export const navigationOptions = {
  headerTintColor: colors.primaryButtonColor,
};

