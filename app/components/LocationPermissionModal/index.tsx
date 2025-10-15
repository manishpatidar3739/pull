import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Dimensions, Image, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../../theme/colors';
import { Fonts } from '../../theme/Fonts';

const { width, height } = Dimensions.get('window');

const MAP_IMAGE = require('../../assets/basicinformation/map.png');

interface LocationPermissionModalProps {
  visible: boolean;
  onWhileUsing: () => void;
  onOnlyOnce: () => void;
  onDontAllow: () => void;
}

const LocationPermissionModal: React.FC<LocationPermissionModalProps> = ({
  visible,
  onWhileUsing,
  onOnlyOnce,
  onDontAllow,
}) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      statusBarTranslucent={true}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Title */}
          <Text style={styles.title}>Enable Location Services</Text>
          
          {/* Subtitle */}
          <Text style={styles.subtitle}>
            We use your location to enhance your{'\n'}experience and show relevant content.
          </Text>

          {/* Map Image with Pin */}
          <View style={styles.mapContainer}>
              <Image
                source={MAP_IMAGE}
                style={styles.mapImage}
                resizeMode="cover"
              />
          </View>

          {/* Buttons */}
          <TouchableOpacity
            style={styles.gradientButtonContainer}
            onPress={onWhileUsing}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradientButton}
            >
              <Text style={styles.gradientButtonText}>While Using The App</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={onOnlyOnce}
            activeOpacity={0.7}
          >
            <Text style={styles.secondaryButtonText}>Only This Time</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tertiaryButton}
            onPress={onDontAllow}
            activeOpacity={0.7}
          >
            <Text style={styles.tertiaryButtonText}>Don't Allow</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: '#1a2332',
    borderRadius: 16,
    padding: 28,
    width: width * 0.9,
    maxWidth: 400,
    alignItems: 'center',
    ...Platform.select({
      android: {
        elevation: 10,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
      },
    }),
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    fontFamily: Fonts.bold,
    color: colors.commonWhiteColor,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: Fonts.regular,
    color: '#E3E8EF',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 28,
    paddingHorizontal: Platform.OS === 'android' ? 4 : 0,
  },
  mapContainer: {
    width: Platform.OS === 'android' ? 240 : 290,
    height: Platform.OS === 'android' ? 240 : 290,
    marginBottom: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#0f1824',
    borderWidth: 3,
    borderColor: '#8B7355',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  mapImage: {
    width: Platform.OS === 'android' ? 240 : 290,
    height: Platform.OS === 'android' ? 240 : 290,
    borderRadius: 12,
  },
  pinOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    top: '40%',
  },
  pinOuter: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#22c55e',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#22c55e',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  pinInner: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#1a2332',
  },
  pinShadow: {
    width: 30,
    height: 8,
    borderRadius: 15,
    backgroundColor: 'rgba(34, 197, 94, 0.3)',
    marginTop: 4,
  },
  gradientButtonContainer: {
    width: '100%',
    marginBottom: 12,
  },
  gradientButton: {
    height: 54,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      android: {
        elevation: 3,
      },
    }),
  },
  gradientButtonText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Fonts.bold,
    color: '#000000',
    letterSpacing: 0.3,
  },
  secondaryButton: {
    width: '100%',
    height: 54,
    backgroundColor: '#374151',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    ...Platform.select({
      android: {
        elevation: 2,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
      },
    }),
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Fonts.semiBold,
    color: colors.commonWhiteColor,
  },
  tertiaryButton: {
    width: '100%',
    height: 54,
    backgroundColor: '#374151',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      android: {
        elevation: 2,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
      },
    }),
  },
  tertiaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Fonts.semiBold,
    color: colors.commonWhiteColor,
  },
});

export default LocationPermissionModal;

