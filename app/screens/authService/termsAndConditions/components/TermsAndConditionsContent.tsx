import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import GradientButton from '../../../../components/GradientButton';
import { styles } from './styles';

interface TermsAndConditionsContentProps {
  accepted: boolean;
  onAcceptToggle: () => void;
  onBack: () => void;
  onAccept: () => void;
  loading?: boolean;
}

const TermsAndConditionsContent: React.FC<TermsAndConditionsContentProps> = ({
  accepted,
  onAcceptToggle,
  onBack,
  onAccept,
  loading = false,
}) => {
  return (
    <View style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBarFilled} />
        <View style={styles.progressBarFilled} />
        <View style={styles.progressBarEmpty} />
      </View>

      {/* Title */}
      <Text style={styles.title}>Terms & Conditions</Text>

      {/* Terms Content - Scrollable */}
      <View style={styles.termsContainer}>
        <ScrollView 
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
        </ScrollView>
      </View>

      {/* Checkbox */}
      <TouchableOpacity 
        style={styles.checkboxContainer}
        onPress={onAcceptToggle}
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
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <GradientButton
          title="Accept & Continue →"
          onPress={onAccept}
          loading={loading}
          disabled={!accepted || loading}
          style={styles.acceptButton}
        />
      </View>
    </View>
  );
};

export default TermsAndConditionsContent;

