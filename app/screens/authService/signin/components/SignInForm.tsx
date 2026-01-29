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
import SocialButton from '../../../../components/SocialButton';
import GradientButton from '../../../../components/GradientButton';
import { LOGO_ICON, EMAIL_ICON, LOCK_ICON, SHOW_PASSWORD_ICON, HIDE_PASSWORD_ICON } from '../../../../theme/constantImages';
import { styles } from './styles';

interface SignInFormProps {
  onSignIn: (email: string, password: string) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onAppleSignIn: () => void;
  onGoogleSignIn: () => void;
  loading?: boolean;
}

const SignInSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

const SignInForm: React.FC<SignInFormProps> = ({
  onSignIn,
  onForgotPassword,
  onSignUp,
  onAppleSignIn,
  onGoogleSignIn,
  loading = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Formik
      initialValues={{ email: '', password: '' }}
      validationSchema={SignInSchema}
      onSubmit={(values) => {
        onSignIn(values.email, values.password);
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
                <Text style={styles.title}>Welcome To PULL</Text>
                <Text style={styles.subtitle}>Sign in to continue</Text>

                {/* Social Buttons */}
                <View style={styles.socialContainer}>
                  {Platform.OS === 'ios' && <SocialButton
                    title="Continue with Apple"
                    icon="apple"
                    onPress={onAppleSignIn}
                  />}
                  <SocialButton
                    title="Continue with Google"
                    icon="google"
                    onPress={onGoogleSignIn}
                    style={styles.googleButton}
                  />
                </View>

                {/* OR Divider */}
                <View style={styles.dividerContainer}>
                  <View style={styles.dividerLine} />
                  <Text style={styles.dividerText}>OR</Text>
                  <View style={styles.dividerLine} />
                </View>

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
                      autoComplete="off"
                      textContentType="none"
                      importantForAutofill="no"
                      autoCorrect={false}
                      spellCheck={false}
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

                {/* Sign In Button */}
                <GradientButton
                  title="Sign In"
                  onPress={handleSubmit}
                  loading={loading}
                  style={styles.signInButton}
                />

                {/* Bottom Links */}
                <View style={styles.bottomLinks}>
                  <TouchableOpacity onPress={onForgotPassword}>
                    <Text style={styles.forgotPassword}>Forgot password?</Text>
                  </TouchableOpacity>
                  <View style={styles.signUpContainer}>
                    <Text style={styles.signUpText}>Need an account? </Text>
                    <TouchableOpacity onPress={onSignUp} activeOpacity={0.7}>
                      <Text style={styles.signUpLink}>Sign up</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </TouchableWithoutFeedback>
          </ScrollView>
        </KeyboardAvoidingView>
      )}
    </Formik>
  );
};

export default SignInForm;
