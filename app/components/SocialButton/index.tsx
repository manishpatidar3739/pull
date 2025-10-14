import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, Image, ViewStyle, TextStyle } from 'react-native';
import { colors } from '../../theme/colors';
import { Fonts } from '../../theme/Fonts';
import { APPLE_ICON, GOOGLE_ICON } from '../../theme/constantImages';

interface SocialButtonProps {
  title: string;
  onPress: () => void;
  icon?: 'apple' | 'google';
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

const SocialButton: React.FC<SocialButtonProps> = ({
  title,
  onPress,
  icon,
  style,
  textStyle,
  disabled = false,
}) => {
  const renderIcon = () => {
    if (icon === 'apple' && APPLE_ICON) {
      return <Image source={APPLE_ICON} style={styles.iconImage} resizeMode="contain" />;
    } else if (icon === 'google' && GOOGLE_ICON) {
      return <Image source={GOOGLE_ICON} style={styles.iconImage} resizeMode="contain" />;
    }
    return null;
  };

  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      {renderIcon()}
      <Text style={[styles.buttonText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2c3e50',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    height: 52,
    borderWidth: 1,
    borderColor: '#3d4f62',
  },
  buttonText: {
    fontSize: 17,
    fontWeight: '600',
    fontFamily: Fonts.semiBold,
    color: colors.commonWhiteColor,
    marginLeft: 12,
  },
  iconImage: {
    width: 24,
    height: 24,
  },
});

export default SocialButton;

