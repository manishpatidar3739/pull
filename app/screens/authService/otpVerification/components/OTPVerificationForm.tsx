import React from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { colors } from '../../../../theme/colors';
import GradientButton from '../../../../components/GradientButton';
import { styles } from './styles';

interface OTPVerificationFormProps {
  email: string;
  otp: string[];
  inputRefs: React.MutableRefObject<Array<TextInput | null>>;
  onOtpChange: (value: string, index: number) => void;
  onKeyPress: (e: any, index: number) => void;
  onVerify: () => void;
  onResendCode: () => void;
  onChangeEmail: () => void;
  loading?: boolean;
  canResend: boolean;
  timer: number;
  isOtpComplete: boolean;
}

const OTPVerificationForm: React.FC<OTPVerificationFormProps> = ({
  email,
  otp,
  inputRefs,
  onOtpChange,
  onKeyPress,
  onVerify,
  onResendCode,
  onChangeEmail,
  loading = false,
  canResend,
  timer,
  isOtpComplete,
}) => {

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>Verify Your Email</Text>
      
      {/* Subtitle with email */}
      <View style={styles.subtitleContainer}>
        <Text style={styles.subtitle}>
          We've sent a verification code to your email address. "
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
            selectTextOnFocus
            textAlign="center"
            autoFocus={index === 0}
          />
        ))}
      </View>

      {/* Verify Button */}
      <GradientButton
        title="Verify Code"
        onPress={onVerify}
        loading={loading}
        disabled={!isOtpComplete || loading}
        style={styles.verifyButton}
      />

      {/* Resend Code */}
      <View style={styles.resendContainer}>
        <Text style={styles.resendText}>Didn't receive OTP code? </Text>
        <TouchableOpacity onPress={onResendCode} disabled={!canResend || loading}>
          <Text style={[styles.resendLink, (!canResend || loading) && styles.resendDisabled]}>
            {!canResend && timer > 0 ? `Resend Code (${timer}s)` : 'Resend Code'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OTPVerificationForm;

