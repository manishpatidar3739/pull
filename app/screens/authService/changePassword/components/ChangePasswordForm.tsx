import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { colors } from '../../../../theme/colors';
import { LOCK_ICON, LEFT_GREY_ICON, SHOW_PASSWORD_ICON, HIDE_PASSWORD_ICON } from '../../../../theme/constantImages';
import GradientButton from '../../../../components/GradientButton';
import { styles } from './styles';

interface ChangePasswordFormProps {
  onSubmit: (values: any) => void;
  onBackToSignIn: () => void;
  loading?: boolean;
}

// Validation Schema
const validationSchema = Yup.object().shape({
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/[0-9]/, 'Password must contain at least one number')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
});

const ChangePasswordForm: React.FC<ChangePasswordFormProps> = ({
  onSubmit,
  onBackToSignIn,
  loading = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const initialValues = {
    password: '',
    confirmPassword: '',
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
      validateOnChange={true}
      validateOnBlur={true}
    >
      {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
        <View style={styles.container}>
          {/* Password Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <View style={[styles.inputWrapper, touched.password && errors.password && styles.inputError]}>
              <Image 
                source={LOCK_ICON} 
                style={styles.inputIcon}
              />
              <TextInput
                placeholder="Enter Password"
                placeholderTextColor={colors.placeholderText}
                value={values.password}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                style={styles.input}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete="new-password"
                textContentType="newPassword"
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIconButton}
              >
                <Image
                  source={showPassword ? HIDE_PASSWORD_ICON : SHOW_PASSWORD_ICON}
                  style={styles.eyeIcon}
                />
              </TouchableOpacity>
            </View>
            {touched.password && errors.password && (
              <Text style={styles.errorText}>{errors.password}</Text>
            )}
          </View>

          {/* Confirm Password Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Confirm Password</Text>
            <View style={[styles.inputWrapper, touched.confirmPassword && errors.confirmPassword && styles.inputError]}>
              <Image 
                source={LOCK_ICON} 
                style={styles.inputIcon}
              />
              <TextInput
                placeholder="Confirm Password"
                placeholderTextColor={colors.placeholderText}
                value={values.confirmPassword}
                onChangeText={handleChange('confirmPassword')}
                onBlur={handleBlur('confirmPassword')}
                style={styles.input}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
                autoComplete="new-password"
                textContentType="newPassword"
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                style={styles.eyeIconButton}
              >
                <Image
                  source={showConfirmPassword ? HIDE_PASSWORD_ICON : SHOW_PASSWORD_ICON}
                  style={styles.eyeIcon}
                />
              </TouchableOpacity>
            </View>
            {touched.confirmPassword && errors.confirmPassword && (
              <Text style={styles.errorText}>{errors.confirmPassword}</Text>
            )}
          </View>

          {/* Change Password Button */}
          <GradientButton
            title="Change Password"
            onPress={() => handleSubmit()}
            loading={loading}
            disabled={loading}
            style={styles.changePasswordButton}
          />

          {/* Back to Sign In */}
          <TouchableOpacity onPress={onBackToSignIn} style={styles.backContainer}>
            <Image source={LEFT_GREY_ICON} style={styles.backIconImage} />
            <Text style={styles.backText}>Back to sign in</Text>
          </TouchableOpacity>
        </View>
      )}
    </Formik>
  );
};

export default ChangePasswordForm;
