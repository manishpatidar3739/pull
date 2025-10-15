import React from 'react';
import { TouchableOpacity, View, Animated, Platform, StyleSheet } from 'react-native';
import { scale } from '../../../../utils/scale';

interface CustomToggleProps {
  value: boolean;
  onToggle: () => void;
}

const toggleStyles = StyleSheet.create({
  toggleContainer: {
    width: scale(45),
    height: scale(25),
    borderRadius: scale(20),
    justifyContent: 'center',
  },
  toggleCircle: {
    width: scale(21),
    height: scale(21),
    borderRadius: scale(12),
    backgroundColor: '#ffffff',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },
});

const CustomToggle: React.FC<CustomToggleProps> = ({ value, onToggle }) => {
  const animatedValue = React.useRef(new Animated.Value(value ? 1 : 0)).current;

  React.useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: value ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [value]);

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 20],
  });

  const backgroundColor = value ? '#84CC16' : '#9ca3af';

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onToggle}
      style={[
        toggleStyles.toggleContainer,
        { backgroundColor },
      ]}
    >
      <Animated.View
        style={[
          toggleStyles.toggleCircle,
          {
            transform: [{ translateX }],
          },
        ]}
      />
    </TouchableOpacity>
  );
};

export default CustomToggle;

