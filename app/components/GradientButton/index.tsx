import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle, TextStyle, View, Image, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../../theme/colors';
import { Fonts } from '../../theme/Fonts';
import { RIGHT_ARROW_ICON } from '../../theme/constantImages';
import { scale } from '../../utils/scale';

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  showArrow?: boolean;
}

const GradientButton: React.FC<GradientButtonProps> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  style,
  textStyle,
  showArrow = false,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={style}
    >
      <LinearGradient
        colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[
          styles.gradient,
          disabled && styles.gradientDisabled,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={colors.commonWhiteColor} size="small" />
        ) : (
          <View style={styles.buttonContent}>
            <Text style={[styles.buttonText, textStyle]}>{title}</Text>
            {showArrow && (
              <Image source={RIGHT_ARROW_ICON} style={styles.arrowIcon} />
            )}
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  gradient: {
    height: Platform.OS === 'android' ? 56 : 52,
    borderRadius: scale(8),
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    ...Platform.select({
      android: {
        elevation: 3,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
    }),
  },
  gradientDisabled: {
    opacity: 0.5,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Platform.OS === 'android' ? 6 : 8,
  },
  buttonText: {
    fontSize: Platform.OS === 'android' ? 16 : 16,
    fontWeight: '600',
    fontFamily: Fonts.bold,
    color: '#000000',
    letterSpacing: Platform.OS === 'android' ? 0.2 : 0.3,
  },
  arrowIcon: {
    width: Platform.OS === 'android' ? 14 : 12,
    height: Platform.OS === 'android' ? 14 : 12,
    tintColor: '#000000',
  },
});

export default GradientButton;

