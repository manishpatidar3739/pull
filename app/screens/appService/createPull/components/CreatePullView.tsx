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
import { BACK_GREY_ICON, DROPDOWN_ICON, PUBLIC_ICON, FRIENDS_ONLY_ICON, ANONYMOUS_ICON } from '../../../../theme/constantImages';
import GradientButton from '../../../../components/GradientButton';
import { CreatePullFormData } from '../index';
import { styles } from './styles.tsx';

interface CreatePullViewProps {
  formData: CreatePullFormData;
  isLoading: boolean;
  showCategoryPicker: boolean;
  categories: string[];
  onBack: () => void;
  onInputChange: (field: keyof CreatePullFormData, value: any) => void;
  onOptionChange: (index: number, value: string) => void;
  onAddOption: () => void;
  onRemoveOption: (index: number) => void;
  onCategoryPress: () => void;
  onCategoryToggle: (category: string) => void;
  onCategoryPickerClose: () => void;
  onVisibilitySelect: (visibility: 'public' | 'friends' | 'anonymous') => void;
  onSubmit: () => void;
}

const CreatePullView: React.FC<CreatePullViewProps> = ({
  formData,
  isLoading,
  showCategoryPicker,
  categories,
  onBack,
  onInputChange,
  onOptionChange,
  onAddOption,
  onRemoveOption,
  onCategoryPress,
  onCategoryToggle,
  onCategoryPickerClose,
  onVisibilitySelect,
  onSubmit,
}) => {
  const validOptionsCount = formData.options.filter(opt => opt.trim().length > 0).length;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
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
          <Text style={styles.headerTitle}>Create Pull</Text>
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
        {/* Question Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            What's your question? <Text style={styles.requiredStar}>*</Text>
          </Text>
          <TextInput
            style={[styles.input, styles.questionInput]}
            placeholder="Ask something that will spark debate."
            placeholderTextColor="#6B7280"
            value={formData.question}
            onChangeText={(value) => onInputChange('question', value)}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            editable={!isLoading}
          />
        </View>

        {/* Poll Options */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            Poll Options ({validOptionsCount}/4) <Text style={styles.requiredStar}>*</Text>
          </Text>
          {formData.options.map((option, index) => (
            <View key={index} style={styles.optionRow}>
              <Text style={styles.optionNumber}>{index + 1}</Text>
              <TextInput
                style={styles.optionInput}
                placeholder={`Option ${index + 1}`}
                placeholderTextColor="#6B7280"
                value={option}
                onChangeText={(value) => onOptionChange(index, value)}
                editable={!isLoading}
              />
            </View>
          ))}
          {formData.options.length < 4 && (
            <TouchableOpacity
              style={styles.addOptionButton}
              onPress={onAddOption}
              disabled={isLoading}
              activeOpacity={0.7}
            >
              <Text style={styles.addOptionText}>+ Add another option</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Category Dropdown */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Category (optional)</Text>
          <TouchableOpacity
            style={styles.selectButton}
            onPress={onCategoryPress}
            disabled={isLoading}
          >
            <Text style={[styles.selectText, formData.categories.length > 0 && styles.selectTextSelected]}>
              {formData.categories.length > 0 
                ? `${formData.categories.length} selected` 
                : 'Select a category'}
            </Text>
            <Image source={DROPDOWN_ICON} style={styles.selectArrowIcon} />
          </TouchableOpacity>
        </View>

        {/* Visibility Options */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            Who can see this poll? <Text style={styles.requiredStar}>*</Text>
          </Text>
          
          {/* Public Option */}
          <TouchableOpacity
            style={[
              styles.visibilityCard,
              formData.visibility === 'public' && styles.visibilityCardSelected,
            ]}
            onPress={() => onVisibilitySelect('public')}
            disabled={isLoading}
            activeOpacity={0.7}
          >
            <View style={styles.visibilityIconContainer}>
              <Image 
                source={PUBLIC_ICON} 
                style={[
                  styles.visibilityIconImage,
                  { tintColor: formData.visibility === 'public' ? '#ffffff' : '#97A3B6' }
                ]} 
                resizeMode="contain" 
              />
            </View>
            <View style={styles.visibilityContent}>
              <Text style={styles.visibilityTitle}>Public</Text>
              <Text style={styles.visibilityDescription}>
                Anyone can see and vote on this Pull
              </Text>
            </View>
          </TouchableOpacity>

          {/* Friends Only Option */}
          <TouchableOpacity
            style={[
              styles.visibilityCard,
              formData.visibility === 'friends' && styles.visibilityCardSelected,
            ]}
            onPress={() => onVisibilitySelect('friends')}
            disabled={isLoading}
            activeOpacity={0.7}
          >
            <View style={styles.visibilityIconContainer}>
              <Image 
                source={FRIENDS_ONLY_ICON} 
                style={[
                  styles.visibilityIconImage,
                  { tintColor: formData.visibility === 'friends' ? '#ffffff' : '#97A3B6' }
                ]} 
                resizeMode="contain" 
              />
            </View>
            <View style={styles.visibilityContent}>
              <Text style={styles.visibilityTitle}>Friends Only</Text>
              <Text style={styles.visibilityDescription}>
                Only your friends can see and vote on this Pull
              </Text>
            </View>
          </TouchableOpacity>

          {/* Anonymous Option */}
          <TouchableOpacity
            style={[
              styles.visibilityCard,
              formData.visibility === 'anonymous' && styles.visibilityCardSelected,
            ]}
            onPress={() => onVisibilitySelect('anonymous')}
            disabled={isLoading}
            activeOpacity={0.7}
          >
            <View style={styles.visibilityIconContainer}>
              <Image 
                source={ANONYMOUS_ICON} 
                style={[
                  styles.visibilityIconImage,
                  { tintColor: formData.visibility === 'anonymous' ? '#ffffff' : '#97A3B6' }
                ]} 
                resizeMode="contain" 
              />
            </View>
            <View style={styles.visibilityContent}>
              <Text style={styles.visibilityTitle}>Anonymous</Text>
              <Text style={styles.visibilityDescription}>
                Anyone can see and vote on this pull, but no one knows you made it
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Create Pull Button */}
        <View style={styles.submitButtonWrapper}>
          <GradientButton
            title="Create Pull"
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
              <Text style={styles.pickerTitle}>Category popup</Text>
              <FlatList
                data={categories}
                keyExtractor={(item: string, index: number) => index.toString()}
                renderItem={({ item, index }: { item: string; index: number }) => {
                  const isSelected = formData.categories.includes(item);
                  return (
                    <TouchableOpacity
                      style={[
                        styles.pickerItem,
                        index !== categories.length - 1 && styles.pickerItemWithBorder,
                      ]}
                      onPress={() => onCategoryToggle(item)}
                      activeOpacity={0.7}
                    >
                      <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                        {isSelected && <Text style={styles.checkmark}>✓</Text>}
                      </View>
                      <Text style={styles.pickerItemText}>
                        {item}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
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

export default CreatePullView;

