import { StyleSheet, Platform, Dimensions } from 'react-native';
import { Fonts } from '../../../../theme/Fonts';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: width * 0.88,
    maxWidth: 450,
    maxHeight: height * 0.75,
    backgroundColor: '#1a2332',
    borderRadius: 16,
    overflow: 'hidden',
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
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: Platform.OS === 'android' ? 18 : 17,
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
    fontSize: 24,
    fontWeight: '400',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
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
    fontSize: Platform.OS === 'android' ? 14 : 13,
    fontFamily: Fonts.regular,
    lineHeight: Platform.OS === 'android' ? 20 : 19,
  },
});

