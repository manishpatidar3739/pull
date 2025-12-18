import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  Platform
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { colors } from '../../../../theme/colors';
import GradientButton from '../../../../components/GradientButton';
import { LOGO_ICON, EMAIL_ICON, LOCK_ICON, LEFT_GREY_ICON, SHOW_PASSWORD_ICON, HIDE_PASSWORD_ICON } from '../../../../theme/constantImages';
import { styles } from './styles';

interface SignUpFormProps {
  onSignUp: (email: string, password: string, confirmPassword: string) => void;
  onBackToSignIn: () => void;
  loading?: boolean;
}

const SignUpSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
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

const SignUpForm: React.FC<SignUpFormProps> = ({
  onSignUp,
  onBackToSignIn,
  loading = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <Formik
      initialValues={{ email: '', password: '', confirmPassword: '' }}
      validationSchema={SignUpSchema}
      onSubmit={(values) => {
        onSignUp(values.email, values.password, values.confirmPassword);
      }}
    >
      {({ handleChange, handleBlur, handleSubmit, values, errors, touched, setTouched }) => (
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <TouchableWithoutFeedback
              onPress={() => {
                Keyboard.dismiss();
                setTouched({});
              }}
            >
              <View style={styles.container}>
                {/* Logo */}
                <View style={styles.logoContainer}>
                  {LOGO_ICON ? (
                    <Image source={LOGO_ICON} style={styles.logo} resizeMode="contain" />
                  ) : (
                    <View style={styles.logoPlaceholder}>
                      <Text style={styles.logoText}>P</Text>
                    </View>
                  )}
                </View>

                {/* Title */}
                <Text style={styles.title}>Create Your Account</Text>
                <Text style={styles.subtitle}>Set up your account details to get started.</Text>

                {/* Email Input */}
                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Email</Text>
                  <View style={[styles.inputWrapper, touched.email && errors.email && styles.inputError]}>
                    {EMAIL_ICON ? (
                      <Image source={EMAIL_ICON} style={styles.inputIconImage} />
                    ) : (
                      <Text style={styles.inputIcon}>✉️</Text>
                    )}
                    <TextInput
                      placeholder="you@example.com"
                      placeholderTextColor={colors.placeholderText}
                      value={values.email}
                      onChangeText={handleChange('email')}
                      onBlur={handleBlur('email')}
                      style={styles.input}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="off"
                      textContentType="none"
                    />
                  </View>
                  {touched.email && errors.email && (
                    <Text style={styles.errorText}>{errors.email}</Text>
                  )}
                </View>

                {/* Password Input */}
                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Password</Text>
                  <View style={[styles.inputWrapper, touched.password && errors.password && styles.inputError]}>
                    {LOCK_ICON ? (
                      <Image source={LOCK_ICON} style={styles.inputIconImage} />
                    ) : (
                      <Text style={styles.inputIcon}>🔒</Text>
                    )}
                    <TextInput
                      placeholder="Enter Password"
                      placeholderTextColor={colors.placeholderText}
                      value={values.password}
                      onChangeText={handleChange('password')}
                      onBlur={handleBlur('password')}
                      style={styles.input}
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="off"
                      textContentType="oneTimeCode"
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
                    {LOCK_ICON ? (
                      <Image source={LOCK_ICON} style={styles.inputIconImage} />
                    ) : (
                      <Text style={styles.inputIcon}>🔒</Text>
                    )}
                    <TextInput
                      placeholder="Confirm Password"
                      placeholderTextColor={colors.placeholderText}
                      value={values.confirmPassword}
                      onChangeText={handleChange('confirmPassword')}
                      onBlur={handleBlur('confirmPassword')}
                      style={styles.input}
                      secureTextEntry={!showConfirmPassword}
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="off"
                      textContentType="oneTimeCode"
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

                {/* Sign Up Button */}
                <GradientButton
                  title="Sign Up"
                  onPress={handleSubmit}
                  loading={loading}
                  style={styles.signUpButton}
                />

                {/* Back to Sign In Link */}
                <TouchableOpacity onPress={onBackToSignIn} style={styles.backToSignIn}>
                  <Image source={LEFT_GREY_ICON} style={styles.backIconImage} />
                  <Text style={styles.backToSignInText}>Back to sign in</Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </ScrollView>
        </KeyboardAvoidingView>
      )}
    </Formik>
  );
};

export default SignUpForm;


