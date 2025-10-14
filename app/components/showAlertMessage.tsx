import { StyleSheet } from 'react-native';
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
  showMessage({
    message: message,
    description: description,
    type: type,
    backgroundColor: backgroundColor,
    position: position ? position : 'bottom',
    duration: duration ? duration : 2500,
    textStyle: { textAlign: 'left' },
    titleStyle: { textAlign: 'left' },
    color: color != undefined ? color : '#FFFFFF',
    animated: true,
    style: [styles.container, mainContainer],
  });
}

const styles = StyleSheet.create({
  container: {
    height: '100%',
  },
});

