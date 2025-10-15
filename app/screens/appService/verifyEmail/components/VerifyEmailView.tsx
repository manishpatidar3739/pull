import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Platform,
  TextInput,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BACK_GREY_ICON } from '../../../../theme/constantImages';
import GradientButton from '../../../../components/GradientButton';
import { styles } from './styles.tsx';

interface VerifyEmailViewProps {
  email: string;
  otp: string[];
  isLoading: boolean;
  inputRefs: React.MutableRefObject<(TextInput | null)[]>;
  onOtpChange: (value: string, index: number) => void;
  onKeyPress: (e: any, index: number) => void;
  onChangeEmail: () => void;
  onResendCode: () => void;
  onBack: () => void;
  onSubmit: () => void;
}

const VerifyEmailView: React.FC<VerifyEmailViewProps> = ({
  email,
  otp,
  isLoading,
  inputRefs,
  onOtpChange,
  onKeyPress,
  onChangeEmail,
  onResendCode,
  onBack,
  onSubmit,
}) => {
  const isOtpComplete = otp.every(digit => digit !== '');

  return (
    <View style={styles.container}>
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
          <Text style={styles.headerTitle}>Verify your email</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>
      
      <View style={styles.headerBorder} />

      {/* Content - Same as Auth Flow */}
      <View style={styles.content}>
        {/* Description with email */}
        <View style={styles.subtitleContainer}>
          <Text style={styles.subtitle}>
            We've sent a verification code to your email address.{'\n'}"
            <Text style={styles.emailText}>{email}</Text>" 
            {' '}
            <Text style={styles.changeEmailText} onPress={onChangeEmail}>
              Change Email
            </Text>
          </Text>
        </View>

        {/* OTP Input Boxes */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                inputRefs.current[index] = ref;
              }}
              style={[styles.otpInput, digit && styles.otpInputFilled]}
              value={digit}
              onChangeText={(value) => onOtpChange(value, index)}
              onKeyPress={(e) => onKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              editable={!isLoading}
              selectTextOnFocus
              textAlign="center"
              autoFocus={index === 0}
            />
          ))}
        </View>

        {/* Verify Code Button */}
        <GradientButton
          title="Verify Code"
          onPress={onSubmit}
          disabled={!isOtpComplete || isLoading}
          loading={isLoading}
          style={styles.verifyButton}
        />

        {/* Resend Code */}
        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Didn't receive OTP code? </Text>
          <TouchableOpacity onPress={onResendCode} disabled={isLoading}>
            <Text style={[styles.resendLink, isLoading && styles.resendDisabled]}>
              Resend Code
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default VerifyEmailView;
