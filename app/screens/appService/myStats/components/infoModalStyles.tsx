import { StyleSheet, Platform, Dimensions } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';
import { moderateScale } from '../../../../utils/scale';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  backgroundTouchable: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  modalContainer: {
    width: width * 0.88,
    height:  height * 0.70,
    maxWidth: 450,
    maxHeight: height * 0.75,
    backgroundColor: '#111A2D',
    borderRadius: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.5,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom:10
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: moderateScale(16),
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    flex: 1,
  },
  closeButton: {
    padding: 4,
    marginLeft: 12,
  },
  closeIcon: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '400',
  },
  scrollView: {
    flex: 1,
    maxHeight: height * 0.6,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 30,
  },
  statItem: {
    flexDirection: 'row',
    marginBottom: Platform.OS === 'android' ? 24 : 22,
  },
  iconContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    marginTop: 2,
  },
  statIconImage: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
    tintColor: '#8b92a0',
  },
  textContainer: {
    flex: 1,
  },
  statTitle: {
    color: '#ffffff',
    fontSize: Platform.OS === 'android' ? 16 : 15,
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    marginBottom: 6,
  },
  statDescription: {
    color: '#9ca3af',
    fontSize: 14,
    fontFamily: Fonts.semiBold,
    lineHeight: Platform.OS === 'android' ? 20 : 19,
  },
});

