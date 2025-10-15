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
import { BACK_GREY_ICON, EMAIL_ICON } from '../../../../theme/constantImages';
import GradientButton from '../../../../components/GradientButton';
import { styles } from './styles.tsx';

interface ChangeEmailFormValues {
  email: string;
}

interface ChangeEmailViewProps {
  isLoading: boolean;
  onBack: () => void;
  onSubmit: (values: ChangeEmailFormValues) => void | Promise<void>;
}

// Validation Schema
const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email is required'),
});

const ChangeEmailView: React.FC<ChangeEmailViewProps> = ({
  isLoading,
  onBack,
  onSubmit,
}) => {
  const initialValues = {
    email: '',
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
          <Text style={styles.headerTitle}>Change Email</Text>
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
            {/* New Email */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>New Email</Text>
              <View style={[
                styles.inputContainer,
                touched.email && errors.email && styles.inputError
              ]}>
                <Image source={EMAIL_ICON} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="you@example.com"
                  placeholderTextColor="#6B7280"
                  value={values.email}
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  editable={!isLoading}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
              {touched.email && errors.email && (
                <Text style={styles.errorText}>{errors.email}</Text>
              )}
            </View>

            {/* Verify Email Button */}
            <View style={styles.buttonWrapper}>
              <GradientButton
                title="Verify Email"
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

export default ChangeEmailView;
