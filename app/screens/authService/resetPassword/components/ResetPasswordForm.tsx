import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { colors } from '../../../../theme/colors';
import { LOGO_ICON, EMAIL_ICON, LEFT_GREY_ICON } from '../../../../theme/constantImages';
import GradientButton from '../../../../components/GradientButton';
import { styles } from './styles.tsx';

interface ResetPasswordFormProps {
  onSubmit: (values: any) => void;
  onBackToSignIn: () => void;
  loading?: boolean;
}

// Validation Schema
const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email('Please enter a valid email')
    .required('Email is required'),
});

const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({
  onSubmit,
  onBackToSignIn,
  loading = false,
}) => {
  const initialValues = {
    email: '',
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
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Image
              source={LOGO_ICON}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          {/* Title */}
          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.subtitle}>
            Enter your email, and we'll send an OTP to{'\n'}your email ID to reset your password.
          </Text>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <View style={[styles.inputWrapper, touched.email && errors.email && styles.inputError]}>
              <Image 
                source={EMAIL_ICON} 
                style={styles.inputIcon}
              />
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
              />
            </View>
            {touched.email && errors.email && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}
          </View>

          {/* Reset Password Button */}
          <GradientButton
            title="Reset Password"
            onPress={() => handleSubmit()}
            loading={loading}
            disabled={loading}
            style={styles.resetButton}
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

export default ResetPasswordForm;

