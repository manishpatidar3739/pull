import React, { useState, useRef } from 'react';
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
  TouchableWithoutFeedback,
  Keyboard,
  Animated,
} from 'react-native';
import CustomToggle from '../../notificationSettings/components/CustomToggle';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { Swipeable } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import { BACK_GREY_ICON, SETTINGS_RIGHT_ARROW_ICON, PUBLIC_ICON, FRIENDS_ONLY_ICON, ANONYMOUS_ICON, SETTINGS_DELETE_ICON, UPSIDE_ICON, DOWNSIDE_ICON, DELETE_OPTION_ICON } from '../../../../theme/constantImages';
import GradientButton from '../../../../components/GradientButton';
import { CreatePullFormData, Category } from '../index';
import { styles } from './styles.tsx';
import { verticalScale } from '../../../../utils/scale.tsx';

interface CreatePullViewProps {
  formData: CreatePullFormData;
  isLoading: boolean;
  showCategoryPicker: boolean;
  categories: Category[];
  onBack: () => void;
  onCategoryPress: () => void;
  onCategoryPickerClose: () => void;
  onSubmit: (values: CreatePullFormData) => void;
  fromChat?: boolean;
}

// Validation Schema
const CreatePullSchema = Yup.object().shape({
  question: Yup.string()
    .trim()
    .min(1, 'Question is required')
    .max(150, 'Question must be at most 150 characters')
    .required('Question is required'),
  options: Yup.array()
    .of(Yup.string().nullable().max(85, 'Option must be at most 85 characters'))
    .test('valid-options', 'At least 2 options must be filled', function (value) {
      if (!value || !Array.isArray(value)) return false;
      const validOptions = value.filter(opt => opt && typeof opt === 'string' && opt.trim().length > 0);
      return validOptions.length >= 2;
    })
    .required('Poll options are required'),
  categories: Yup.array()
    .of(Yup.object())
    .optional(),
  visibility: Yup.string()
    .oneOf(['public', 'friends', 'anonymous'], 'Please select a visibility option')
    .required('Visibility is required'),
});

// Swipeable Option Row Component
interface SwipeableOptionRowProps {
  index: number;
  option: string;
  totalOptions: number;
  isLoading: boolean;
  hasError: boolean;
  onOptionChange: (index: number, value: string) => void;
  onBlur: () => void;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
  onDelete: (index: number) => void;
}

const SwipeableOptionRow: React.FC<SwipeableOptionRowProps> = ({
  index,
  option,
  totalOptions,
  isLoading,
  hasError,
  onOptionChange,
  onBlur,
  onMoveUp,
  onMoveDown,
  onDelete,
}) => {
  const swipeableRef = useRef<Swipeable>(null);

  const renderRightActions = (progress: Animated.AnimatedInterpolation<number>) => {
    const scaleValue = progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0.8, 1],
      extrapolate: 'clamp',
    });

    const canMoveUp = index > 0;
    const canMoveDown = index < totalOptions - 1;
    const canDelete = totalOptions > 2;

    return (
      <View style={styles.swipeActionsContainer}>
        {/* Move Up Button */}
        <TouchableOpacity
          style={[
            styles.swipeActionButton,
            styles.swipeActionUp,
            !canMoveUp && styles.swipeActionDisabled
          ]}
          onPress={() => {
            if (canMoveUp) {
              onMoveUp(index);
              swipeableRef.current?.close();
            }
          }}
          disabled={!canMoveUp}
          activeOpacity={canMoveUp ? 0.7 : 1}
        >
          <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
            <Image
              source={UPSIDE_ICON}
              style={[
                styles.swipeActionIcon,
                !canMoveUp && styles.swipeActionIconDisabled
              ]}
              resizeMode="contain"
            />
          </Animated.View>
        </TouchableOpacity>

        {/* Move Down Button */}
        <TouchableOpacity
          style={[
            styles.swipeActionButton,
            styles.swipeActionDown,
            !canMoveDown && styles.swipeActionDisabled
          ]}
          onPress={() => {
            if (canMoveDown) {
              onMoveDown(index);
              swipeableRef.current?.close();
            }
          }}
          disabled={!canMoveDown}
          activeOpacity={canMoveDown ? 0.7 : 1}
        >
          <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
            <Image
              source={DOWNSIDE_ICON}
              style={[
                styles.swipeActionIcon,
                !canMoveDown && styles.swipeActionIconDisabled
              ]}
              resizeMode="contain"
            />
          </Animated.View>
        </TouchableOpacity>

        {/* Delete Button */}
        <TouchableOpacity
          style={[
            styles.swipeActionButton,
            styles.swipeActionDelete,
            !canDelete && styles.swipeActionDisabled
          ]}
          onPress={() => {
            if (canDelete) {
              onDelete(index);
              swipeableRef.current?.close();
            }
          }}
          disabled={!canDelete}
          activeOpacity={canDelete ? 0.7 : 1}
        >
          <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
            <Image
              source={DELETE_OPTION_ICON}
              style={[
                styles.swipeActionIcon,
                !canDelete && styles.swipeActionIconDisabled
              ]}
              resizeMode="contain"
            />
          </Animated.View>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <Swipeable
      ref={swipeableRef}
      renderRightActions={renderRightActions}
      overshootRight={false}
      friction={2}
    >
      <View style={styles.optionRow}>
        <View style={styles.optionNumberView}>
          <Text style={styles.optionNumber}>{index + 1}</Text>
        </View>
        <TextInput
          style={[
            styles.optionInput,
            hasError && styles.inputError
          ]}
          placeholder={`Option ${index + 1}`}
          placeholderTextColor="#6B7280"
          value={option}
          onChangeText={(value) => {
            // Count newlines to limit to 3 lines
            const lines = value.split('\n');
            if (lines.length <= 3) {
              onOptionChange(index, value);
            }
            swipeableRef.current?.close();
          }}
          onBlur={onBlur}
          editable={!isLoading}
          multiline
          numberOfLines={3}
          maxLength={85}
          textAlignVertical="top"
        />
      </View>
    </Swipeable>
  );
};

const CreatePullView: React.FC<CreatePullViewProps> = ({
  formData,
  isLoading,
  showCategoryPicker,
  categories,
  onBack,
  onCategoryPress,
  onCategoryPickerClose,
  onSubmit,
  fromChat,
}) => {
  const [showMaxAnswersPicker, setShowMaxAnswersPicker] = useState(false);
  return (
    <Formik
      initialValues={formData}
      validationSchema={CreatePullSchema}
      enableReinitialize={true}
      onSubmit={(values) => {
        onSubmit(values);
      }}
      validateOnChange={true}
      validateOnBlur={true}
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        setFieldValue,
        setFieldTouched,
        isValid,
      }) => {
        console.log("==errors=", errors)
        // Calculate valid options count (non-empty options)
        // This recalculates on every render when values.options changes
        const validOptionsCount = (() => {
          if (!values.options || !Array.isArray(values.options)) {
            return 0;
          }
          return values.options.filter(opt => {
            return opt !== null && opt !== undefined && typeof opt === 'string' && opt.trim().length > 0;
          }).length;
        })();

        // Custom validation check
        const isFormValid = (() => {
          const hasQuestion = values.question && values.question.trim().length > 0;
          const hasValidOptions = validOptionsCount >= 2;
          const hasVisibility = values.visibility && ['public', 'friends', 'anonymous'].includes(values.visibility);
          return hasQuestion && hasValidOptions && hasVisibility;
        })();

        const handleOptionChange = (index: number, value: string) => {
          const newOptions = [...values.options];
          newOptions[index] = value;
          setFieldValue('options', newOptions, true); // Set shouldValidate to true
          setFieldTouched('options', true);
        };

        const handleAddOption = () => {
          if (values.options.length < 4) {
            setFieldValue('options', [...values.options, '']);
          }
        };

        const handleMoveOptionUp = (index: number) => {
          if (index === 0) return;
          const newOptions = [...values.options];
          [newOptions[index - 1], newOptions[index]] = [newOptions[index], newOptions[index - 1]];
          setFieldValue('options', newOptions);
        };

        const handleMoveOptionDown = (index: number) => {
          if (index === values.options.length - 1) return;
          const newOptions = [...values.options];
          [newOptions[index], newOptions[index + 1]] = [newOptions[index + 1], newOptions[index]];
          setFieldValue('options', newOptions);
        };

        const handleDeleteOption = (index: number) => {
          if (values.options.length <= 2) return; // Minimum 2 options required
          const newOptions = values.options.filter((_, i) => i !== index);
          setFieldValue('options', newOptions);
        };


        const handleVisibilitySelect = (visibility: 'public' | 'friends' | 'anonymous') => {
          setFieldValue('visibility', visibility, true); // Set shouldValidate to true to clear errors
          setFieldTouched('visibility', true, false); // Mark as touched, don't re-validate
        };

        const handleCategoryToggle = (category: Category) => {
          const isSelected = !!values.categories.find(c => c.id === category.id);
          const newCategories = isSelected
            ? values.categories.filter(c => c.id !== category.id)
            : [...values.categories, category];
          setFieldValue('categories', newCategories);
        };

        return (
          <TouchableWithoutFeedback onPress={() => {
            Keyboard.dismiss();
            setFieldTouched('question', false);
            setFieldTouched('options', false);
            setFieldTouched('visibility', false);
          }}>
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
                  <Text style={styles.headerTitle}>{fromChat ? 'Create Pull' : 'Create Pull'}</Text>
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
                    style={[
                      styles.input,
                      styles.questionInput,
                      touched.question && errors.question && styles.inputError
                    ]}
                    placeholder="Ask something that will spark debate."
                    placeholderTextColor="#6B7280"
                    value={values.question}
                    onChangeText={handleChange('question')}
                    onBlur={handleBlur('question')}
                    multiline
                    numberOfLines={3}
                    textAlignVertical="top"
                    editable={!isLoading}
                    maxLength={150}
                  />
                  {touched.question && errors.question && (
                    <Text style={styles.errorText}>{errors.question}</Text>
                  )}
                </View>

                {/* Poll Options */}
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>
                    Pull Options ({String(validOptionsCount)}/4) <Text style={styles.requiredStar}>*</Text>
                  </Text>
                  {values.options.map((option, index) => (
                    <SwipeableOptionRow
                      key={index}
                      index={index}
                      option={option}
                      totalOptions={values.options.length}
                      isLoading={isLoading}
                      hasError={!!(touched.options && errors.options)}
                      onOptionChange={handleOptionChange}
                      onBlur={() => setFieldTouched('options', true)}
                      onMoveUp={handleMoveOptionUp}
                      onMoveDown={handleMoveOptionDown}
                      onDelete={handleDeleteOption}
                    />
                  ))}
                  {touched.options && errors.options && (
                    <Text style={styles.errorText}>{errors.options}</Text>
                  )}
                  {values.options.length < 4 && (
                    <TouchableOpacity
                      style={styles.addOptionButton}
                      onPress={handleAddOption}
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
                    <Text style={[styles.selectText, values.categories.length > 0 && styles.selectTextSelected]}>
                      Select a category
                    </Text>
                    <Image source={SETTINGS_RIGHT_ARROW_ICON} resizeMode="contain" style={styles.selectArrowIcon} />
                  </TouchableOpacity>

                  {/* Selected Categories Chips */}
                  {values.categories.length > 0 && (
                    <View style={styles.categoryChipsContainer}>
                      {values.categories.map((category: Category, index: number) => (
                        <View key={index} style={styles.categoryChip}>
                          <Text style={styles.categoryChipText}>{category.name}</Text>
                          <TouchableOpacity
                            style={styles.categoryChipCloseButton}
                            onPress={() => handleCategoryToggle(category)}
                            disabled={isLoading}
                            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                          >
                            <View style={styles.categoryChipCloseIconContainer}>
                              <Text style={styles.categoryChipCloseIcon}>✕</Text>
                            </View>
                          </TouchableOpacity>
                        </View>
                      ))}
                    </View>
                  )}
                </View>

                {/* Vote Settings Section (Only for Chat Polls) */}
                {fromChat && (
                  <View style={styles.voteSettingsContainer}>
                    <Text style={styles.voteSettingsHeader}>Vote Settings</Text>

                    {/* Change Vote Toggle */}
                    <View style={styles.voteSettingRow}>
                      <View style={styles.voteSettingInfo}>
                        <Text style={styles.voteSettingTitle}>Change Vote</Text>
                        <Text style={styles.voteSettingDescription}>
                          Ability to change vote after submitting
                        </Text>
                      </View>
                      <CustomToggle
                        //@ts-ignore
                        value={values.allow_change_vote}
                        onToggle={() => setFieldValue('allow_change_vote', !values.allow_change_vote)}
                      />
                    </View>

                    {/* Multiple Answers Section */}
                    <View style={styles.voteSettingRow2}>
                      <View style={styles.voteSettingMain}>
                        <View style={styles.voteSettingInfo}>
                          <Text style={styles.voteSettingTitle}>Allow the ability to vote on multiple answers</Text>
                        </View>
                        <CustomToggle
                          //@ts-ignore
                          value={values.allow_multiple_votes}
                          onToggle={() => {
                            const val = !values.allow_multiple_votes;
                            setFieldValue('allow_multiple_votes', val);
                            if (!val) {
                              setFieldValue('max_votes_per_user', 1);
                            } else {
                              // Show "Select Number" by default when enabled
                              setFieldValue('max_votes_per_user', 0);
                            }
                          }}
                        />
                      </View>

                      {/* Max Answers Selection (Only if Multiple Answers is enabled) */}
                      <View style={{ height: 1, backgroundColor: '#2A3A4C', marginVertical: verticalScale(15) }} />
                      <View style={styles.possibleAnswersContainer}>
                        <Text style={styles.possibleAnswersLabel}>How many possible answers</Text>
                        <TouchableOpacity
                          style={[styles.possibleAnswersDropdown, !values.allow_multiple_votes && { opacity: 0.5 }]}
                          onPress={() => setShowMaxAnswersPicker(true)}
                          disabled={!values.allow_multiple_votes}
                        >
                          <Text style={styles.dropdownText}>
                            {values.max_votes_per_user === 0 ? 'Select Number' : values.max_votes_per_user}
                          </Text>
                          <Image source={SETTINGS_RIGHT_ARROW_ICON} resizeMode='contain' style={styles.dropdownIcon} />
                        </TouchableOpacity>
                      </View>
                    </View>


                  </View>
                )}

                {/* Visibility Options */}
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>
                    Who can see this poll? <Text style={styles.requiredStar}>*</Text>
                  </Text>

                  {/* Public Option */}
                  <TouchableOpacity
                    style={[
                      styles.visibilityCard,
                      values.visibility === 'public' && styles.visibilityCardSelected,
                    ]}
                    onPress={() => handleVisibilitySelect('public')}
                    disabled={isLoading}
                    activeOpacity={0.7}
                  >
                    <View style={styles.visibilityIconContainer}>
                      <Image
                        source={PUBLIC_ICON}
                        style={[
                          styles.visibilityIconImage,
                          { tintColor: values.visibility === 'public' ? '#ffffff' : '#97A3B6' }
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
                      values.visibility === 'friends' && styles.visibilityCardSelected,
                    ]}
                    onPress={() => handleVisibilitySelect('friends')}
                    disabled={isLoading}
                    activeOpacity={0.7}
                  >
                    <View style={styles.visibilityIconContainer}>
                      <Image
                        source={FRIENDS_ONLY_ICON}
                        style={[
                          styles.visibilityIconImage,
                          { tintColor: values.visibility === 'friends' ? '#ffffff' : '#97A3B6' }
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
                      values.visibility === 'anonymous' && styles.visibilityCardSelected,
                    ]}
                    onPress={() => handleVisibilitySelect('anonymous')}
                    disabled={isLoading}
                    activeOpacity={0.7}
                  >
                    <View style={styles.visibilityIconContainer}>
                      <Image
                        source={ANONYMOUS_ICON}
                        style={[
                          styles.visibilityIconImage,
                          { tintColor: values.visibility === 'anonymous' ? '#ffffff' : '#97A3B6' }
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
                  {touched.visibility && errors.visibility && !values.visibility && (
                    <Text style={styles.errorText}>{errors.visibility}</Text>
                  )}
                </View>

                {/* Create Pull Button */}
                <View style={styles.submitButtonWrapper}>
                  <GradientButton
                    title={fromChat ? "Send To Chat" : "Create Pull"}
                    onPress={handleSubmit}
                    disabled={isLoading || !isFormValid}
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
                      <Text style={styles.pickerTitle}>Category</Text>
                      <FlatList
                        data={categories}
                        keyExtractor={(item: Category) => item.id.toString()}
                        renderItem={({ item, index }: { item: Category; index: number }) => {
                          const isSelected = !!values.categories.find(c => c.id === item.id);
                          return (
                            <TouchableOpacity
                              style={[
                                styles.pickerItem,
                                index !== categories.length - 1 && styles.pickerItemWithBorder,
                              ]}
                              onPress={() => handleCategoryToggle(item)}
                              activeOpacity={0.7}
                            >
                              <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                                {isSelected && <Text style={styles.checkmark}>✓</Text>}
                              </View>
                              <Text style={styles.pickerItemText}>
                                {item?.name
                                  ? item.name.charAt(0).toUpperCase() + item.name.slice(1)
                                  : ''}
                              </Text>
                            </TouchableOpacity>
                          );
                        }}
                        showsVerticalScrollIndicator={false}
                        initialNumToRender={5}
                        maxToRenderPerBatch={5}
                      />
                    </View>
                  </TouchableOpacity>
                </TouchableOpacity>
              </Modal>

              {/* Max Answers Picker Modal */}
              <Modal
                visible={showMaxAnswersPicker}
                transparent
                animationType="fade"
                onRequestClose={() => setShowMaxAnswersPicker(false)}
              >
                <TouchableOpacity
                  style={styles.modalOverlay}
                  activeOpacity={1}
                  onPress={() => setShowMaxAnswersPicker(false)}
                >
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={(e) => e.stopPropagation()}
                  >
                    <View style={styles.pickerContainer}>
                      <Text style={styles.pickerTitle}>How many possible answers</Text>
                      <FlatList
                        data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
                        keyExtractor={(item) => item.toString()}
                        renderItem={({ item, index }) => {
                          const isSelected = values.max_votes_per_user === item;
                          return (
                            <TouchableOpacity
                              style={[
                                styles.pickerItem,
                                index !== 9 && styles.pickerItemWithBorder,
                              ]}
                              onPress={() => {
                                setFieldValue('max_votes_per_user', item);
                                setShowMaxAnswersPicker(false);
                              }}
                              activeOpacity={0.7}
                            >
                              <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                                {isSelected && <Text style={styles.checkmark}>✓</Text>}
                              </View>
                              <Text style={styles.pickerItemText}>{item}</Text>
                            </TouchableOpacity>
                          );
                        }}
                      />
                    </View>
                  </TouchableOpacity>
                </TouchableOpacity>
              </Modal>
            </KeyboardAvoidingView>
          </TouchableWithoutFeedback>
        );
      }}
    </Formik>
  );
};

export default CreatePullView;

