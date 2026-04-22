import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BACK_GREY_ICON } from '../../../../theme/constantImages';
import TermsAndConditionsContent from '../../../../components/TermsAndConditionsContent';
import { styles } from './styles.tsx';

interface TermsAndConditionsViewProps {
  onBack: () => void;
}

const TermsAndConditionsView: React.FC<TermsAndConditionsViewProps> = ({
  onBack,
}) => {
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
        {/* Status Bar Spacer */}
        <View style={styles.statusBarSpacer} />
        
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Terms & Condition</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>
      
      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Content */}
      <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 20 }}>
        <TermsAndConditionsContent />
      </View>
    </View>
  );
};

export default TermsAndConditionsView;
