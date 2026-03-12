import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TextStyle, StyleProp, Platform, requireNativeComponent, UIManager } from 'react-native';

// Safely check if BlurView is available in the native build
const isBlurViewAvailable = !!UIManager.getViewManagerConfig('RCTBlurView');
let BlurView: any = null;
if (isBlurViewAvailable) {
  BlurView = require("@react-native-community/blur").BlurView;
}

interface BlurredTextProps {
  text: string;
  style?: StyleProp<TextStyle>;
  blurRadius?: number;
}

/**
 * BlurredText Component
 * 
 * Renders text with a high-fidelity Gaussian blur effect matching Figma.
 * Uses native BlurView if available, otherwise falls back to a premium 
 * multi-layer shadow stack for instant visual fidelity without breaking.
 */
const BlurredText: React.FC<BlurredTextProps> = ({ text, style, blurRadius = 40 }) => {
  const flattenedStyle = StyleSheet.flatten(style) || {};
  const textColor = flattenedStyle.color || '#FFFFFF';

  // Create a misty Gaussian cloud using a custom stack
  // This is used as a high-quality fallback or enhancement
  const layers = useMemo(() => {
    const stack = [];
    const layerCount = 40; // High density for smooth blending
    for (let i = 0; i < layerCount; i++) {
      // Multi-directional offset creates a cohesive sphere of blur
      const angle = (i * 2 * Math.PI) / 8; // Reset angle every 8 layers for spiral
      const spread = (i / layerCount) * (blurRadius * 0.3);
      const opacity = 0.05;

      stack.push(
        <Text
          key={i}
          style={[
            style,
            styles.absoluteText,
            {
              color: textColor,
              opacity,
              textShadowColor: textColor,
              textShadowOffset: { width: 0, height: 0 },
              textShadowRadius: blurRadius * 0.8, // Large shadow radius for softness
              transform: [
                { translateX: Math.cos(angle) * spread },
                { translateY: Math.sin(angle) * spread }
              ]
            }
          ]}
        >
          {text}
        </Text>
      );
    }
    return stack;
  }, [text, style, textColor, blurRadius]);

  return (
    <View style={styles.container}>
      {/* Base text (completely transparent) to hold layout space */}
      <Text style={[style, { opacity: 0 }]}>{text}</Text>

      {/* The "Misty" stack - provides smooth Gaussian look immediately */}
      {layers}

      {/* A single grounding layer with zero text shape - just a glow */}


      {/* 
          Native BlurView overlay if available. 
          When this becomes available (after rebuild), it will add the final layer of depth.
      */}
      {isBlurViewAvailable && BlurView && (
        <BlurView
          style={StyleSheet.absoluteFill}
          blurType="dark"
          blurAmount={30}
          reducedTransparencyFallbackColor="transparent"
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderRadius: 4,
  },
  absoluteText: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
});

export default BlurredText;
