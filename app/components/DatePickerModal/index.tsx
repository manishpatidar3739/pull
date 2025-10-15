import React from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import GradientButton from '../GradientButton';
import { colors } from '../../theme/colors';
import { Fonts } from '../../theme/Fonts';

interface DatePickerModalProps {
  isVisible: boolean;
  date: Date;
  onConfirm: (date: Date) => void;
  onCancel: () => void;
  maximumDate?: Date;
  minimumDate?: Date;
  title?: string;
}

const DatePickerModal: React.FC<DatePickerModalProps> = ({
  isVisible,
  date,
  onConfirm,
  onCancel,
  maximumDate,
  minimumDate,
  title = 'Select Date',
}) => {
  const [selectedDate, setSelectedDate] = React.useState(date);

  React.useEffect(() => {
    setSelectedDate(date);
  }, [date]);

  const handleConfirm = () => {
    onConfirm(selectedDate);
  };

  const handleDateChange = (event: any, date?: Date) => {
    // On Android, the date picker is dismissed when a date is selected or cancelled
    if (Platform.OS === 'android') {
      if (event.type === 'set' && date) {
        // User selected a date
        onConfirm(date);
      } else {
        // User cancelled
        onCancel();
      }
    } else {
      // On iOS, just update the selected date
      if (date) {
        setSelectedDate(date);
      }
    }
  };

  // On Android, show native date picker directly
  if (Platform.OS === 'android') {
    if (!isVisible) return null;
    
    return (
      <DateTimePicker
        value={date}
        mode="date"
        display="default"
        onChange={handleDateChange}
        maximumDate={maximumDate}
        minimumDate={minimumDate}
      />
    );
  }

  // On iOS, show custom modal with date picker
  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <TouchableOpacity 
          style={styles.overlayTouchable} 
          activeOpacity={1}
          onPress={onCancel}
        />
        
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>{title}</Text>
            </View>

            {/* Date Picker */}
            <View style={styles.pickerContainer}>
              <DateTimePicker
                value={selectedDate}
                mode="date"
                display="spinner"
                onChange={handleDateChange}
                maximumDate={maximumDate}
                minimumDate={minimumDate}
                textColor="#FFFFFF"
                style={styles.picker}
                themeVariant="dark"
              />
            </View>

            {/* Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={onCancel}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>

              <GradientButton
                title="Confirm"
                onPress={handleConfirm}
                style={styles.confirmButton}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'flex-end',
  },
  overlayTouchable: {
    flex: 1,
  },
  modalContainer: {
    width: '100%',
  },
  modalContent: {
    backgroundColor: '#0d1520',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'ios' ? 34 : 24,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#1f2937',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  header: {
    marginBottom: 20,
    alignItems: 'center',
    paddingBottom: 0,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: Fonts.bold,
    color: colors.commonWhiteColor,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  pickerContainer: {
    backgroundColor: '#0a0f1a',
    borderRadius: 16,
    marginTop: 20,
    marginBottom: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2d3e52',
    paddingVertical: 8,
  },
  picker: {
    width: '100%',
    height: 200,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    height: 52,
    backgroundColor: '#1B2438',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#293346',
  },
  cancelText: {
    fontSize: 15,
    fontWeight: '600',
    fontFamily: Fonts.semiBold,
    color: '#e5e7eb',
  },
  confirmButton: {
    flex: 1,
  },
});

export default DatePickerModal;

