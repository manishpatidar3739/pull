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
import { BACK_GREY_ICON, BACK_WHITE_ICON, DROPDOWN_ICON } from '../../../../theme/constantImages';
import GradientButton from '../../../../components/GradientButton';
import { ContactFormData } from '../index';
import { styles } from './styles.tsx';

interface ContactUsViewProps {
  formData: ContactFormData;
  isLoading: boolean;
  showReasonPicker: boolean;
  reasons: string[];
  onBack: () => void;
  onInputChange: (field: keyof ContactFormData, value: string) => void;
  onReasonPress: () => void;
  onReasonSelect: (reason: string) => void;
  onReasonPickerClose: () => void;
  onSend: () => void;
}

const ContactUsView: React.FC<ContactUsViewProps> = ({
  formData,
  isLoading,
  showReasonPicker,
  reasons,
  onBack,
  onInputChange,
  onReasonPress,
  onReasonSelect,
  onReasonPickerClose,
  onSend,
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
          <Text style={styles.headerTitle}>Contact Us</Text>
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
        {/* Name Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter name"
            placeholderTextColor="#6B7280"
            value={formData.name}
            onChangeText={(value) => onInputChange('name', value)}
            editable={!isLoading}
          />
        </View>

        {/* Select Reason */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Select Reason</Text>
          <TouchableOpacity
            style={styles.selectButton}
            onPress={onReasonPress}
            disabled={isLoading}
          >
            <Text style={[styles.selectText, formData.reason && styles.selectTextSelected]}>
              {formData.reason || 'Select'}
            </Text>
            <Image source={DROPDOWN_ICON} style={styles.selectArrowIcon} />
          </TouchableOpacity>
        </View>

        {/* Message Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Message</Text>
          <TextInput
            style={[styles.input, styles.messageInput]}
            placeholder="Write here..."
            placeholderTextColor="#6B7280"
            value={formData.message}
            onChangeText={(value) => onInputChange('message', value)}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            editable={!isLoading}
          />
        </View>

        {/* Send Button */}
        <View style={styles.sendButtonWrapper}>
          <GradientButton
            title="Send"
            onPress={onSend}
            disabled={isLoading}
            loading={isLoading}
          />
        </View>
      </ScrollView>

      {/* Reason Picker Modal */}
      <Modal
        visible={showReasonPicker}
        transparent
        animationType="fade"
        onRequestClose={onReasonPickerClose}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={onReasonPickerClose}
        >
          <TouchableOpacity
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.pickerContainer}>
              <View style={styles.pickerHeader}>
                <Text style={styles.pickerTitle}>Select Reason</Text>
                <TouchableOpacity onPress={onReasonPickerClose}>
                  <Text style={styles.pickerCloseText}>✕</Text>
                </TouchableOpacity>
              </View>
              <FlatList
                data={reasons}
                keyExtractor={(item: string, index: number) => index.toString()}
                renderItem={({ item, index }: { item: string; index: number }) => (
                  <TouchableOpacity
                    style={[
                      styles.pickerItem,
                      formData.reason === item && styles.pickerItemSelected,
                      index === reasons.length - 1 && styles.pickerItemLast,
                    ]}
                    onPress={() => onReasonSelect(item)}
                    activeOpacity={0.7}
                  >
                    <Text style={[
                      styles.pickerItemText,
                      formData.reason === item && styles.pickerItemTextSelected,
                    ]}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                )}
                showsVerticalScrollIndicator={false}
                initialNumToRender={8}
                maxToRenderPerBatch={8}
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

export default ContactUsView;

