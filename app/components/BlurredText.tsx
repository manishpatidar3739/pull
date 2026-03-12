import React, { useMemo, useState } from 'react';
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

  // Generate deterministic Jitter based on string content to prevent random re-renders
  const hash = useMemo(() => {
    let h = 0;
    for (let i = 0; i < text.length; i++) h = (Math.imul(31, h) + text.charCodeAt(i)) | 0;
    return h;
  }, [text]);

  const layers = useMemo(() => {
    const stack = [];
    const layerCount = 40;
    for (let i = 0; i < layerCount; i++) {
      const angle = (i * 2 * Math.PI) / 8;
      const spread = (i / layerCount) * (blurRadius * 0.4);
      
      // Boosted opacity for visibility against dark backgrounds
      // Total stack opacity will be much higher due to 40 overlapping layers
      const opacity = 0.08; 
      
      // Seeded jitter based on hash to break character definitions
      const jitterScale = 1.1 + (Math.abs((hash ^ i) % 10) / 25);
      const jitterSkew = ((hash ^ i) % 10) / 50;

      stack.push(
        <Text
          key={i}
          style={[
            style,
            styles.absoluteText,
            {
              color: textColor,
              opacity: opacity,
              textShadowColor: textColor,
              textShadowOffset: { width: 0, height: 0 },
              textShadowRadius: blurRadius * 0.6,
              transform: [
                { translateX: Math.cos(angle) * spread },
                { translateY: Math.sin(angle) * spread },
                { scaleX: jitterScale },
                { scaleY: jitterScale },
                { skewX: `${jitterSkew}rad` }
              ]
            }
          ]}
        >
          {text}
        </Text>
      );
    }
    return stack;
  }, [text, style, textColor, blurRadius, hash]);

  return (
    <View style={styles.container}>
      {/* Base layout text (truly hidden) */}
      <Text style={[style, { color: 'transparent' }]}>{text}</Text>

      {/* The Misty stack content - Renders immediately */}
      {layers}

      {/* Native BlurView overlay if available */}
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
