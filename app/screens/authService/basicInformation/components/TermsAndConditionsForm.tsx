import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Animated, Image } from 'react-native';
import GradientButton from '../../../../components/GradientButton';
import { BACK_WHITE_ICON } from '../../../../theme/constantImages';
import { styles } from './styles';
import TermsAndConditionsContent from '../../../../components/TermsAndConditionsContent';

interface TermsAndConditionsFormProps {
  onAccept: () => void;
  onBack: () => void;
  loading?: boolean;
  currentStep: number;
}

const TermsAndConditionsForm: React.FC<TermsAndConditionsFormProps> = ({
  onAccept,
  onBack,
  loading = false,
  currentStep,
}) => {
  const [accepted, setAccepted] = useState(false);
  const progressAnim2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate second progress bar
    Animated.timing(progressAnim2, {
      toValue: 1,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [progressAnim2]);

  return (
    <View style={styles.container}>
      {/* Animated Progress Bar - 2 bars total, both filled */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBarFilled} />
        <View style={styles.progressBarEmpty}>
          <Animated.View
            style={[
              styles.progressBarFilled,
              {
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                opacity: progressAnim2,
                width: progressAnim2.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              }
            ]}
          />
        </View>
      </View>

      {/* Title */}
      <Text style={styles.title}>Terms & Conditions</Text>

      {/* Terms Content - Scrollable */}
      <View style={styles.termsContainer}>
        {/* <ScrollView
          style={styles.termsScrollView}
          showsVerticalScrollIndicator={true}
          nestedScrollEnabled={true}
        >
          <Text style={styles.termsText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </Text>

          <Text style={styles.termsHeading}>Where does it come from?</Text>
          <Text style={styles.termsText}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </Text>

          <Text style={styles.termsHeading}>Why do we use it?</Text>
          <Text style={styles.termsText}>
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.
          </Text>

          <Text style={styles.termsText}>
            Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).
          </Text>
        </ScrollView> */}
        <TermsAndConditionsContent style={styles.termsScrollView} />
      </View>

      {/* Checkbox */}
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => setAccepted(!accepted)}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, accepted && styles.checkboxChecked]}>
          {accepted && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={styles.checkboxLabel}>I accept all terms and condition.</Text>
      </TouchableOpacity>

      {/* Navigation Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Image source={BACK_WHITE_ICON} style={styles.backIconImage} />
        </TouchableOpacity>

        <View style={{ flex: 1, alignItems: 'flex-end' }}>
          <GradientButton
            title="Accept & Continue"
            onPress={onAccept}
            style={{ width: '70%' }}
            loading={loading}
            disabled={!accepted || loading}
            showArrow={true}
          />
        </View>
      </View>
    </View>
  );
};

export default TermsAndConditionsForm;

