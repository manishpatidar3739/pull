import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Platform,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import LinearGradient from 'react-native-linear-gradient';
import { BACK_GREY_ICON, LOCK_ICON, SHOW_PASSWORD_ICON, HIDE_PASSWORD_ICON } from '../../../../theme/constantImages';
import GradientButton from '../../../../components/GradientButton';
import { styles } from './styles.tsx';

interface ChangePasswordFormValues {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface ChangePasswordViewProps {
  isLoading: boolean;
  showOldPassword: boolean;
  showNewPassword: boolean;
  showConfirmPassword: boolean;
  onBack: () => void;
  onSubmit: (values: ChangePasswordFormValues) => void | Promise<void>;
  onToggleShowOldPassword: () => void;
  onToggleShowNewPassword: () => void;
  onToggleShowConfirmPassword: () => void;
}

// Validation Schema
const validationSchema = Yup.object().shape({
  oldPassword: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Old password is required'),
  newPassword: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/[0-9]/, 'Password must contain at least one number')
    .required('New password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword')], 'Passwords must match')
    .required('Confirm password is required'),
});

const ChangePasswordView: React.FC<ChangePasswordViewProps> = ({
  isLoading,
  showOldPassword,
  showNewPassword,
  showConfirmPassword,
  onBack,
  onSubmit,
  onToggleShowOldPassword,
  onToggleShowNewPassword,
  onToggleShowConfirmPassword,
}) => {

  const initialValues = {
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#0E2A42', '#0E1928', '#0E1015']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        locations={[0, 0.5, 1]}
        style={styles.headerGradient}
      >
        <View style={styles.statusBarSpacer} />
        
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Change Password</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>
      
      <View style={styles.headerBorder} />

      {/* Content with Formik */}
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
        validateOnChange={true}
        validateOnBlur={true}
      >
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Old Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Old Password</Text>
              <View style={[
                styles.inputContainer,
                touched.oldPassword && errors.oldPassword && styles.inputError
              ]}>
                <Image source={LOCK_ICON} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Old Password"
                  placeholderTextColor="#6B7280"
                  value={values.oldPassword}
                  onChangeText={handleChange('oldPassword')}
                  onBlur={handleBlur('oldPassword')}
                  secureTextEntry={!showOldPassword}
                  editable={!isLoading}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={onToggleShowOldPassword} style={styles.eyeButton}>
                  <Image
                    source={showOldPassword ? SHOW_PASSWORD_ICON : HIDE_PASSWORD_ICON}
                    style={styles.eyeIcon}
                  />
                </TouchableOpacity>
              </View>
              {touched.oldPassword && errors.oldPassword && (
                <Text style={styles.errorText}>{errors.oldPassword}</Text>
              )}
            </View>

            {/* New Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>New Password</Text>
              <View style={[
                styles.inputContainer,
                touched.newPassword && errors.newPassword && styles.inputError
              ]}>
                <Image source={LOCK_ICON} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="New Password"
                  placeholderTextColor="#6B7280"
                  value={values.newPassword}
                  onChangeText={handleChange('newPassword')}
                  onBlur={handleBlur('newPassword')}
                  secureTextEntry={!showNewPassword}
                  editable={!isLoading}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={onToggleShowNewPassword} style={styles.eyeButton}>
                  <Image
                    source={showNewPassword ? SHOW_PASSWORD_ICON : HIDE_PASSWORD_ICON}
                    style={styles.eyeIcon}
                  />
                </TouchableOpacity>
              </View>
              {touched.newPassword && errors.newPassword && (
                <Text style={styles.errorText}>{errors.newPassword}</Text>
              )}
            </View>

            {/* Confirm Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Confirm Password</Text>
              <View style={[
                styles.inputContainer,
                touched.confirmPassword && errors.confirmPassword && styles.inputError
              ]}>
                <Image source={LOCK_ICON} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Confirm Password"
                  placeholderTextColor="#6B7280"
                  value={values.confirmPassword}
                  onChangeText={handleChange('confirmPassword')}
                  onBlur={handleBlur('confirmPassword')}
                  secureTextEntry={!showConfirmPassword}
                  editable={!isLoading}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={onToggleShowConfirmPassword} style={styles.eyeButton}>
                  <Image
                    source={showConfirmPassword ? SHOW_PASSWORD_ICON : HIDE_PASSWORD_ICON}
                    style={styles.eyeIcon}
                  />
                </TouchableOpacity>
              </View>
              {touched.confirmPassword && errors.confirmPassword && (
                <Text style={styles.errorText}>{errors.confirmPassword}</Text>
              )}
            </View>

            {/* Change Password Button */}
            <View style={styles.buttonWrapper}>
              <GradientButton
                title="Change Password"
                onPress={() => handleSubmit()}
                disabled={isLoading}
                loading={isLoading}
              />
            </View>
          </ScrollView>
        )}
      </Formik>
    </KeyboardAvoidingView>
  );
};

export default ChangePasswordView;
