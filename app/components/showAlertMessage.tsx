import { StyleSheet, Platform } from 'react-native';
import { showMessage } from 'react-native-flash-message';

export function showCustomAlertMessage(
  message: string,
  description: string,
  type: 'success' | 'danger' | 'info' | 'warning' | 'default',
  color?: string,
  position?: 'top' | 'bottom' | 'center',
  backgroundColor?: string,
  duration?: number,
  mainContainer?: any
) {
  // Determine background color based on type if not provided
  let bgColor = backgroundColor;
  if (!bgColor) {
    switch (type) {
      case 'success':
        bgColor = '#11A663'; // Vibrant Green
        break;
      case 'danger':
        bgColor = '#EF4444'; // Red
        break;
      case 'warning':
        bgColor = '#F59E0B'; // Amber
        break;
      case 'info':
        bgColor = '#3B82F6'; // Blue
        break;
      default:
        bgColor = '#333333';
    }
  }

  showMessage({
    message: description, // Use description as the main text
    type: type,
    icon: type, // Automatically use built-in icons
    backgroundColor: bgColor,
    position: 'top', // Always top for this design
    floating: true,
    duration: duration ? duration : 3000,
    textStyle: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '600',
      textAlign: 'center',
    },
    titleStyle: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: 'bold',
      textAlign: 'center',
    },
    color: color != undefined ? color : '#FFFFFF',
    animated: true,
    style: [
      styles.pillContainer,
      mainContainer,
      // Add a shadow for better visibility
      {
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,
        elevation: 6,
      }
    ],
  });
}

const styles = StyleSheet.create({
  container: {
    height: '100%',
  },
  pillContainer: {
    paddingVertical: 12, // Increased height for better pill look
    borderRadius: 10, // Pill styling
    marginTop: Platform.OS === 'ios' ? 50 : 20, // Adjusted for dynamic island/status bar
    width: '60%',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

