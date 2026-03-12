import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  Modal,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import GradientButton from '../../../../components/GradientButton';
import DatePickerModal from '../../../../components/DatePickerModal';
import CustomToggle from '../../notificationSettings/components/CustomToggle';
import FormImagePicker from '../../../../components/ImagePicker/ImagePicker';
import { BACK_GREY_ICON, BACK_WHITE_ICON, CALENDAR_ICON, DROPDOWN_ICON, GENDER_ICON, PROFILE_CAMERA_ICON, PROFILE_DISTANCE_ICON } from '../../../../theme/constantImages';
import { styles } from './styles.tsx';

interface EditProfileViewProps {
  firstName: string;
  lastName: string;
  birthday: string;
  selectedGender: string;
  bio: string;
  location: string;
  isPrivateAccount: boolean;
  showDatePicker: boolean;
  showGenderPicker: boolean;
  selectedDate: Date;
  genderOptions: string[];
  errors: any;
  touched: any;
  onBack: () => void;
  onFirstNameChange: (text: string) => void;
  onLastNameChange: (text: string) => void;
  onDatePickerOpen: () => void;
  onDateConfirm: (date: Date) => void;
  onDateCancel: () => void;
  onGenderPickerOpen: () => void;
  onGenderSelect: (gender: string) => void;
  onGenderPickerClose: () => void;
  onBioChange: (text: string) => void;
  onSetLocation: () => void;
  onPrivacyToggle: () => void;
  onSave: () => void;
  profileImage: string | null;
  onImageChange: (source: any) => void;
  isTogglingPrivacy?: boolean;
}

const EditProfileView: React.FC<EditProfileViewProps> = ({
  firstName,
  lastName,
  birthday,
  selectedGender,
  bio,
  location,
  isPrivateAccount,
  showDatePicker,
  showGenderPicker,
  selectedDate,
  genderOptions,
  errors,
  touched,
  onBack,
  onFirstNameChange,
  onLastNameChange,
  onDatePickerOpen,
  onDateConfirm,
  onDateCancel,
  onGenderPickerOpen,
  onGenderSelect,
  onGenderPickerClose,
  onBioChange,
  onSetLocation,
  onPrivacyToggle,
  onSave,
  profileImage,
  onImageChange,
  isTogglingPrivacy,
}) => {
  // Get initials from first and last name
  const getInitials = () => {
    const firstInitial = firstName ? firstName.charAt(0).toUpperCase() : '';
    const lastInitial = lastName ? lastName.charAt(0).toUpperCase() : '';
    return firstInitial + lastInitial || 'AC';
  };
  return (
    <>
      {/* Header */}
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
          <Text style={styles.headerTitle}>Edit Profile</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      <View style={styles.headerBorder} />

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <FormImagePicker
            onImageChange={onImageChange}
            showPreview={true}
            renderTrigger={(selectImg: any) => (
              <>
                <LinearGradient
                  colors={['#ffff', '#ffff']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.avatarGradient}
                >
                  <View style={styles.avatarInner}>
                    {profileImage ? (
                      <Image
                        source={{ uri: profileImage }}
                        style={styles.avatarImage}
                        resizeMode="cover"
                      />
                    ) : (
                      <Text style={styles.avatarText}>{getInitials()}</Text>
                    )}
                  </View>
                </LinearGradient>
                <TouchableOpacity
                  style={styles.cameraButton}
                  onPress={() => selectImg()}
                  activeOpacity={0.7}
                >
                  <View style={styles.cameraIconContainer}>
                    <Image source={PROFILE_CAMERA_ICON} style={styles.cameraIconImage} />
                  </View>
                </TouchableOpacity>
              </>
            )}
          />
        </View>

        {/* First Name */}
        <View style={styles.fieldContainer}>
          <Text style={styles.fieldLabel}>First Name</Text>
          <View style={[styles.inputContainer, touched.firstName && errors.firstName && styles.inputError]}>
            <Image
              source={require('../../../../assets/basicinformation/account.png')}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.textInput}
              placeholder="First Name"
              placeholderTextColor="#6B7280"
              value={firstName}
              onChangeText={onFirstNameChange}
            />
          </View>
          {touched.firstName && errors.firstName && (
            <Text style={styles.errorText}>{errors.firstName}</Text>
          )}
        </View>

        {/* Last Name */}
        <View style={styles.fieldContainer}>
          <Text style={styles.fieldLabel}>Last Name</Text>
          <View style={[styles.inputContainer, touched.lastName && errors.lastName && styles.inputError]}>
            <Image
              source={require('../../../../assets/basicinformation/account.png')}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.textInput}
              placeholder="Last Name"
              placeholderTextColor="#6B7280"
              value={lastName}
              onChangeText={onLastNameChange}
            />
          </View>
          {touched.lastName && errors.lastName && (
            <Text style={styles.errorText}>{errors.lastName}</Text>
          )}
        </View>

        {/* Birthday */}
        <View style={styles.fieldContainer}>
          <Text style={styles.fieldLabel}>Birthday</Text>
          <TouchableOpacity style={[styles.datePickerButton, touched.birthday && errors.birthday && styles.inputError]} onPress={onDatePickerOpen}>
            <Image source={CALENDAR_ICON} style={styles.dateIcon} />
            <Text style={styles.dateText}>{birthday}</Text>
          </TouchableOpacity>
          {touched.birthday && errors.birthday ? (
            <Text style={styles.errorText}>{errors.birthday}</Text>
          ) : (
            <Text style={styles.helperText}>Must be 13+ to join</Text>
          )}
        </View>

        {/* Gender */}
        <View style={styles.fieldContainer}>
          <Text style={styles.fieldLabel}>Gender</Text>
          <TouchableOpacity style={[styles.genderButton, touched.gender && errors.gender && styles.inputError]} onPress={onGenderPickerOpen}>
            <Image source={GENDER_ICON} style={styles.genderIcon} />
            <Text style={styles.genderText}>{selectedGender}</Text>
            <Image source={DROPDOWN_ICON} style={styles.dropdownIcon} />
          </TouchableOpacity>
          {touched.gender && errors.gender && (
            <Text style={styles.errorText}>{errors.gender}</Text>
          )}
        </View>

        {/* Bio */}
        <View style={styles.fieldContainer}>
          <Text style={styles.fieldLabel}>Bio</Text>
          <View style={styles.bioContainer}>
            <TextInput
              style={styles.bioInput}
              placeholder="Write your bio..."
              placeholderTextColor="#6B7280"
              value={bio}
              onChangeText={onBioChange}
              multiline
              maxLength={150}
              textAlignVertical="top"
            />
            <Text style={styles.bioCounter}>{bio.length}/150</Text>
          </View>
        </View>

        {/* Location */}
        <View style={styles.fieldContainer}>
          <Text style={styles.fieldLabel}>Location (Optional)</Text>
          <View style={styles.locationContainer}>
            <View style={styles.locationDisplayContainer}>
              <Image source={PROFILE_DISTANCE_ICON} style={styles.locationIcon} />
              <Text style={[styles.locationText, !location && styles.locationPlaceholder]}>
                {location || 'Location'}
              </Text>
              <TouchableOpacity style={styles.setLocationButton} onPress={onSetLocation}>
                <Text style={styles.setLocationText}>Set Location</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>

        {/* Privacy Settings */}
        <View style={styles.fieldContainer}>
          <Text style={styles.fieldLabel}>Privacy Settings</Text>
          <View style={styles.privacyContainer}>
            <View style={styles.privacyInfo}>
              <Text style={styles.privacyTitle}>Ghost Mode</Text>
              <Text style={styles.privacySubtitle}>
                Appear offline and comment anonymously on Pulls
                in your feeds
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {isTogglingPrivacy && (
                <ActivityIndicator size="small" color="#4CAF50" style={{ marginRight: 10 }} />
              )}
              <CustomToggle value={isPrivateAccount} onToggle={onPrivacyToggle} />
            </View>
          </View>
        </View>

        {/* Save Button */}
        <View style={styles.saveButtonContainer}>
          <GradientButton title="Save" onPress={onSave} />
        </View>
      </ScrollView>

      {/* Date Picker Modal */}
      <DatePickerModal
        isVisible={showDatePicker}
        date={selectedDate}
        onConfirm={onDateConfirm}
        onCancel={onDateCancel}
        maximumDate={new Date()}
      />

      {/* Gender Picker Modal */}
      <Modal
        visible={showGenderPicker}
        transparent={true}
        animationType="fade"
        onRequestClose={onGenderPickerClose}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={onGenderPickerClose}
        >
          <View style={styles.genderPickerContainer}>
            <Text style={styles.genderPickerTitle}>Select Gender</Text>
            <View style={styles.genderDivider} />
            <FlatList
              data={genderOptions}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.genderOption}
                  onPress={() => onGenderSelect(item)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.genderOptionText,
                      selectedGender === item && styles.genderOptionTextSelected,
                    ]}
                  >
                    {item}
                  </Text>
                  {selectedGender === item && (
                    <View style={styles.genderCheckmark}>
                      <Text style={styles.genderCheckmarkText}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

export default EditProfileView;

