import React, { useMemo, useState, useEffect } from 'react';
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
 */
const BlurredText = ({ text, style, blurRadius = 40 }: BlurredTextProps) => {
  const flattenedStyle = StyleSheet.flatten(style) || {};
  const textColor = flattenedStyle.color || '#FFFFFF';
  const fontSize = flattenedStyle.fontSize || 14;

  // A small state toggle to force a re-paint cycle for the shadow engine
  const [paintCycle, setPaintCycle] = useState(0);

  useEffect(() => {
    // Kick the rendering engine after mount to ensure consistent initial rendering
    const timer = setTimeout(() => setPaintCycle(1), 50);
    return () => clearTimeout(timer);
  }, []);

  // Generate deterministic Jitter based on string content to prevent random re-renders
  const hash = useMemo(() => {
    let h = 0;
    for (let i = 0; i < text.length; i++) h = (Math.imul(31, h) + text.charCodeAt(i)) | 0;
    return h;
  }, [text]);

  // Create a dense, heavily distorted text core to make text completely unreadable
  const mistCore = useMemo(() => {
    const stack = [];
    const layerCount = 16;
    for (let i = 0; i < layerCount; i++) {
      const angle = (i * 2 * Math.PI) / layerCount;
      const spread = (i / layerCount) * (fontSize * 0.8);

      // Very low opacity per layer — many layers create a solid fog
      const layerOpacity = 0.06;

      // Extreme jitter to completely destroy character shapes
      const jitterScale = 1.5 + (Math.abs((hash ^ i) % 10) / 20);
      const jitterSkew = ((hash ^ i) % 10) / 15;

      stack.push(
        <Text
          key={`mist_${i}`}
          style={[
            style,
            styles.absoluteText,
            {
              color: textColor,
              opacity: layerOpacity,
              textShadowColor: textColor,
              textShadowOffset: { width: 0, height: 0 },
              textShadowRadius: blurRadius * 0.8,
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
  }, [text, style, textColor, blurRadius, hash, fontSize, paintCycle]);

  return (
    <View key={`blur_v_${paintCycle}`} style={styles.container}>
      {/* 1. Base hidden layout text */}
      <Text style={[style, { color: 'transparent' }]}>{text}</Text>

      {/* 2. The Mist Core - Providing the warped material */}
      <View style={StyleSheet.absoluteFill}>
        {mistCore}
      </View>

      {/* 4. The High-Intensity Native Blur Overlay */}
      {isBlurViewAvailable && BlurView && (
        <BlurView
          style={StyleSheet.absoluteFill}
          blurType="light"
          blurAmount={Platform.OS === 'ios' ? 90 : 35}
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
