import { StyleSheet, Platform, Dimensions } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: scale(20),
  },
  modalContainer: {
    width: width * 0.75,
    maxWidth: 320,
    backgroundColor: '#111A2D',
    borderRadius: moderateScale(16),
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
    paddingVertical:10
  },
  optionButton: {
    paddingVertical: verticalScale(18),
    paddingHorizontal: scale(24),
    justifyContent: 'center',
    alignItems: 'center',
  },
  lastOption: {
    paddingBottom: verticalScale(18),
  },
  optionText: {
    color: '#ffffff',
    fontSize: moderateScale(15),
    fontFamily: Fonts.regular,
    fontWeight: '400',
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: scale(20),
  },
});

