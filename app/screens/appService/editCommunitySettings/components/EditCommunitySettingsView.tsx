import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import GradientButton from '../../../../components/GradientButton';
import CustomToggleGroup from '../../groupInfo/components/CustomToggleGroup';
import { styles } from '../../createGroupDetails/components/styles';
import { BACK_GREY_ICON } from '../../../../theme/constantImages';
import { verticalScale, moderateScale, scale } from '../../../../utils/scale';

interface EditCommunitySettingsViewProps {
  groupName: string;
  groupDescription: string;
  isPrivate: boolean;
  onBack: () => void;
  onGroupNameChange: (text: string) => void;
  onGroupDescriptionChange: (text: string) => void;
  onPrivacyToggle: () => void;
  onUpdateSettings: () => void;
  isLoading: boolean;
  keyboardHeight: number;
  insets: { bottom: number };
}

const EditCommunitySettingsView: React.FC<EditCommunitySettingsViewProps> = ({
  groupName,
  groupDescription,
  isPrivate,
  onBack,
  onGroupNameChange,
  onGroupDescriptionChange,
  onPrivacyToggle,
  onUpdateSettings,
  isLoading,
  keyboardHeight,
  insets,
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
        <View style={styles.statusBarSpacer} />
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Edit Community Settings</Text>
          </View>
          <View style={styles.headerPlaceholder} />
        </View>
      </LinearGradient>

      <View style={styles.headerBorder} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: verticalScale(120) + insets.bottom }
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.groupImageSection, { marginTop: verticalScale(20) }]}>
            <TextInput
              style={styles.groupNameInput}
              placeholder="Name this community"
              placeholderTextColor="#97A3B6"
              value={groupName}
              onChangeText={onGroupNameChange}
            />
          </View>

          <View style={styles.descriptionSection}>
            <TextInput
              style={styles.descriptionInput}
              placeholder="Community biography"
              placeholderTextColor="#97A3B6"
              value={groupDescription}
              onChangeText={onGroupDescriptionChange}
              multiline
            />
            <View style={styles.divider} />
            <View style={styles.privacyRow}>
              <View>
                <Text style={styles.privacyTitle}>Private Community</Text>
                <Text style={styles.privacySubtitle}>Only invited members can join</Text>
              </View>
              <CustomToggleGroup
                value={isPrivate}
                onToggle={onPrivacyToggle}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View
        style={[
          styles.buttonContainerWrapper,
          keyboardHeight > 0 && {
            bottom: keyboardHeight - 45
          }
        ]}
        pointerEvents="box-none"
      >

        <SafeAreaView edges={['bottom']} style={[styles.buttonSafeArea, { paddingBottom: insets.bottom + verticalScale(16) }]}>
          <View style={styles.buttonWrapper}>
            <GradientButton
              title={isLoading ? "Updating..." : "Save Changes"}
              onPress={onUpdateSettings}
              disabled={isLoading || !groupName.trim()}
            />
          </View>
        </SafeAreaView>
      </View>
    </View>
  );
};

export default EditCommunitySettingsView;
