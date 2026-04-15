import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface GhostUserIconProps {
  size?: number;
  variant?: 'blue' | 'gray';
}

const GhostUserIcon: React.FC<GhostUserIconProps> = ({ size = 40, variant = 'blue' }) => {
  const isGray = variant === 'gray';
  const colors = isGray ? ['#4B5563', '#374151'] : ['#364154', '#364154'];
  const backgroundColor = isGray ? '#374151' : '#1E3A8A';

  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2, backgroundColor, borderWidth: 2, borderColor: '#ffffff' }]}>
      <LinearGradient
        colors={colors}
        style={styles.gradient}
      >
        <Image
          source={require('../assets/basicinformation/account.png')}
          style={[styles.icon, { width: size * 0.5, height: size * 0.5 }]}
          tintColor="#FFFFFF"
        />
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: '#1E3A8A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    resizeMode: 'contain',
    opacity: 0.8,
  },
});

export default GhostUserIcon;
