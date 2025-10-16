import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, TextInput, Image, TouchableWithoutFeedback, Keyboard, Animated } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import DatePickerModal from '../../../../components/DatePickerModal';
import { colors } from '../../../../theme/colors';
import { ACCOUNT_INFO_ICON, CALENDAR_ICON, GENDER_ICON, BACK_WHITE_ICON, DROPDOWN_ICON } from '../../../../theme/constantImages';
import GradientButton from '../../../../components/GradientButton';
import { styles } from './styles';

interface BasicInformationFormProps {
  initialValues: {
    firstName: string;
    lastName: string;
    birthday: Date;
    gender: string;
  };
  showDatePicker: boolean;
  showGenderPicker: boolean;
  onDatePickerPress: () => void;
  onGenderPickerPress: () => void;
  onSubmit: (values: any) => void;
  onBack: () => void;
  loading?: boolean;
  currentStep: number;
}

// Validation Schema
const validationSchema = Yup.object().shape({
  firstName: Yup.string()
    .trim()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters')
    .matches(/^[a-zA-Z\s]+$/, 'First name can only contain letters')
    .required('First name is required'),
  lastName: Yup.string()
    .trim()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters')
    .matches(/^[a-zA-Z\s]+$/, 'Last name can only contain letters')
    .required('Last name is required'),
  birthday: Yup.date()
    .required('Birthday is required')
    .test('age', 'You must be at least 13 years old', function(value) {
      if (!value) return false;
      const today = new Date();
      const birthDate = new Date(value);
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      return age >= 13;
    }),
  gender: Yup.string()
    .required('Please select your gender'),
});

const GENDER_OPTIONS = ['Male', 'Female', 'Other', 'Prefer not to say'];

const BasicInformationForm: React.FC<BasicInformationFormProps> = ({
  initialValues,
  showDatePicker,
  showGenderPicker,
  onDatePickerPress,
  onGenderPickerPress,
  onSubmit,
  onBack,
  loading = false,
  currentStep,
}) => {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [progressAnim]);

  const formatDate = (date: Date) => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  // Calculate maximum date (must be 13 years old)
  const getMaximumDate = () => {
    const today = new Date();
    const maxDate = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());
    return maxDate;
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
      validateOnChange={true}
      validateOnBlur={true}
    >
      {({ values, errors, touched, handleChange, handleBlur, handleSubmit, setFieldValue, setFieldTouched }) => (
        <TouchableWithoutFeedback onPress={() => {
          Keyboard.dismiss();
          setFieldTouched('firstName', false);
          setFieldTouched('lastName', false);
          setFieldTouched('gender', false);
        }}>
          <View style={styles.container}>
      {/* Animated Progress Bar - 2 bars total */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBarEmpty}>
          <Animated.View 
            style={[
              styles.progressBarFilled,
              {
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                opacity: progressAnim,
                width: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              }
            ]} 
          />
        </View>
        <View style={styles.progressBarEmpty} />
      </View>

      {/* Title */}
      <Text style={styles.title}>Enter Your Basic Information</Text>
      <Text style={styles.subtitle}>Please provide your personal details.</Text>

      {/* First Name Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>First Name</Text>
        <View style={[styles.inputWrapper, touched.firstName && errors.firstName && styles.inputError]}>
              <Image 
                source={ACCOUNT_INFO_ICON}
            style={styles.inputIcon}
          />
          <TextInput
            placeholder="Enter First Name"
            placeholderTextColor={colors.placeholderText}
            value={values.firstName}
            onChangeText={handleChange('firstName')}
            onBlur={handleBlur('firstName')}
            style={styles.input}
            autoCapitalize="words"
          />
        </View>
        {touched.firstName && errors.firstName && (
          <Text style={styles.errorText}>{errors.firstName}</Text>
        )}
      </View>

      {/* Last Name Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Last Name</Text>
        <View style={[styles.inputWrapper, touched.lastName && errors.lastName && styles.inputError]}>
              <Image 
                source={ACCOUNT_INFO_ICON}
            style={styles.inputIcon}
          />
          <TextInput
            placeholder="Enter Last Name"
            placeholderTextColor={colors.placeholderText}
            value={values.lastName}
            onChangeText={handleChange('lastName')}
            onBlur={handleBlur('lastName')}
            style={styles.input}
            autoCapitalize="words"
          />
        </View>
        {touched.lastName && errors.lastName && (
          <Text style={styles.errorText}>{errors.lastName}</Text>
        )}
      </View>

      {/* Birthday Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Birthday</Text>
        <TouchableOpacity 
          onPress={() => {
            onDatePickerPress();
            setFieldTouched('birthday', true);
          }} 
          style={[styles.inputWrapper, touched.birthday && errors.birthday && styles.inputError]}
        >
          <Image 
            source={CALENDAR_ICON} 
            style={styles.inputIcon}
          />
          <Text style={[styles.input, styles.dateText]}>
            {formatDate(values.birthday)}
          </Text>
        </TouchableOpacity>
        <Text style={styles.helperText}>Must be 13+ to join</Text>
        {touched.birthday && errors.birthday && (
          <Text style={styles.errorText}>{String(errors.birthday)}</Text>
        )}
      </View>

      <DatePickerModal
        isVisible={showDatePicker}
        date={values.birthday}
        onConfirm={(selectedDate) => {
          setFieldValue('birthday', selectedDate);
          setFieldTouched('birthday', true);
          onDatePickerPress(); // Close the picker
        }}
        onCancel={onDatePickerPress}
        maximumDate={getMaximumDate()}
        title="Select Your Birthday"
      />

      {/* Gender Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Gender</Text>
        <TouchableOpacity 
          onPress={() => {
            onGenderPickerPress();
            setFieldTouched('gender', true);
          }} 
          style={[styles.inputWrapper, touched.gender && errors.gender && styles.inputError]}
        >
          <Image 
            source={GENDER_ICON} 
            style={styles.inputIcon}
          />
          <Text style={[styles.input, values.gender ? styles.selectedText : styles.placeholderText]}>
            {values.gender || 'Select Gender'}
          </Text>
          <Image source={DROPDOWN_ICON} style={styles.dropdownIcon} />
        </TouchableOpacity>
        {touched.gender && errors.gender && (
          <Text style={styles.errorText}>{errors.gender}</Text>
        )}
      </View>

      {/* Gender Picker Dropdown */}
      {showGenderPicker && (
        <View style={styles.pickerContainer}>
          {GENDER_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option}
              style={[styles.pickerOption, values.gender === option && styles.pickerOptionSelected]}
              onPress={() => {
                setFieldValue('gender', option);
                setFieldTouched('gender', true);
                onGenderPickerPress(); // Close picker
              }}
            >
              <Text style={[styles.pickerOptionText, values.gender === option && styles.pickerOptionTextSelected]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Navigation Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Image source={BACK_WHITE_ICON} style={styles.backIconImage} />
        </TouchableOpacity>

        <GradientButton
          title="Next"
          onPress={() => handleSubmit()}
          loading={loading}
          disabled={loading}
          style={styles.nextButton}
          showArrow={true}
        />
      </View>
    </View>
        </TouchableWithoutFeedback>
      )}
    </Formik>
  );
};

export default BasicInformationForm;

