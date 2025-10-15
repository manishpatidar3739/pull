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
  Modal,
  FlatList,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BACK_GREY_ICON, DROPDOWN_ICON } from '../../../../theme/constantImages';
import GradientButton from '../../../../components/GradientButton';
import { ReportFormData } from '../index';
import { styles } from './styles.tsx';

interface ReportIssueViewProps {
  formData: ReportFormData;
  isLoading: boolean;
  showCategoryPicker: boolean;
  categories: string[];
  onBack: () => void;
  onInputChange: (field: keyof ReportFormData, value: string) => void;
  onCategoryPress: () => void;
  onCategorySelect: (category: string) => void;
  onCategoryPickerClose: () => void;
  onSubmit: () => void;
}

const ReportIssueView: React.FC<ReportIssueViewProps> = ({
  formData,
  isLoading,
  showCategoryPicker,
  categories,
  onBack,
  onInputChange,
  onCategoryPress,
  onCategorySelect,
  onCategoryPickerClose,
  onSubmit,
}) => {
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
        {/* Status Bar Spacer */}
        <View style={styles.statusBarSpacer} />
        
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Report Issue</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>
      
      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Categories for reporting */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Categories for reporting</Text>
          <TouchableOpacity
            style={styles.selectButton}
            onPress={onCategoryPress}
            disabled={isLoading}
          >
            <Text style={[styles.selectText, formData.category && styles.selectTextSelected]}>
              {formData.category || 'Select'}
            </Text>
            <Image source={DROPDOWN_ICON} style={styles.selectArrowIcon} />
          </TouchableOpacity>
        </View>

        {/* Describe the issue */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Describe the issue</Text>
          <TextInput
            style={[styles.input, styles.descriptionInput]}
            placeholder="Write here..."
            placeholderTextColor="#6B7280"
            value={formData.description}
            onChangeText={(value) => onInputChange('description', value)}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            editable={!isLoading}
          />
        </View>

        {/* Submit Button */}
        <View style={styles.submitButtonWrapper}>
          <GradientButton
            title="Submit"
            onPress={onSubmit}
            disabled={isLoading}
            loading={isLoading}
          />
        </View>
      </ScrollView>

      {/* Category Picker Modal */}
      <Modal
        visible={showCategoryPicker}
        transparent
        animationType="fade"
        onRequestClose={onCategoryPickerClose}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={onCategoryPickerClose}
        >
          <TouchableOpacity
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.pickerContainer}>
              <FlatList
                data={categories}
                keyExtractor={(item: string, index: number) => index.toString()}
                renderItem={({ item, index }: { item: string; index: number }) => (
                  <TouchableOpacity
                    style={[
                      styles.pickerItem,
                      index !== categories.length - 1 && styles.pickerItemWithBorder,
                    ]}
                    onPress={() => onCategorySelect(item)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.pickerItemText}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                )}
                showsVerticalScrollIndicator={false}
                initialNumToRender={5}
                maxToRenderPerBatch={5}
                windowSize={5}
                removeClippedSubviews={Platform.OS === 'android'}
              />
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </KeyboardAvoidingView>
  );
};

export default ReportIssueView;

