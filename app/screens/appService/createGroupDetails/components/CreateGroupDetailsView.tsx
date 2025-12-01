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
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import GradientButton from '../../../../components/GradientButton';
import FormImagePicker from '../../../../components/ImagePicker/ImagePicker';
import { styles } from './styles';
import { BACK_GREY_ICON, ADD_A_PHOTO_ICON, USER_AVATAR_ICON } from '../../../../theme/constantImages';
import { verticalScale } from '../../../../utils/scale';

export interface SelectedMember {
  id: string;
  name: string;
  avatar: string;
}

interface CreateGroupDetailsViewProps {
  selectedMembers: SelectedMember[];
  groupName: string;
  groupImage: string | null;
  onBack: () => void;
  onGroupNameChange: (text: string) => void;
  onImageChange: (source: any) => void;
  onCreateGroup: () => void;
  memberCount: number;
  keyboardHeight: number;
  insets: { bottom: number };
  renderFileUri: () => React.ReactNode;
}

const CreateGroupDetailsView: React.FC<CreateGroupDetailsViewProps> = ({
  selectedMembers,
  groupName,
  groupImage,
  onBack,
  onGroupNameChange,
  onImageChange,
  onCreateGroup,
  memberCount,
  keyboardHeight,
  insets,
  renderFileUri,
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
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>New Group</Text>
            <Text style={styles.headerSubtitle}>{memberCount} members</Text>
          </View>

          <View style={styles.headerPlaceholder} />
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Content */}
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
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
        {/* Group Image and Name Section */}
        <View style={styles.groupImageSection}>
          <View style={{ alignItems: 'center' }}>
            <FormImagePicker
              onImageChange={(source: any) => {
                onImageChange(source);
              }}
              showPreview={true}
              renderTrigger={(selectImg: any) => (
                <>
                  <TouchableOpacity
                    style={styles.groupImageContainer}
                    onPress={() => selectImg()}
                    activeOpacity={0.7}
                  >
                    {renderFileUri()}
                  </TouchableOpacity>
                </>
              )}
            />
          </View>

          <TextInput
            style={styles.groupNameInput}
            placeholder="Name this group"
            placeholderTextColor="#97A3B6"
            value={groupName}
            onChangeText={onGroupNameChange}
          />
        </View>
      <View style={styles.headerBorder} />


        {/* Members Section */}
        <View style={styles.membersSection}>
          <Text style={styles.membersLabel}>Members {memberCount || 0}</Text>
          <View style={styles.membersList}>
            {selectedMembers && Array.isArray(selectedMembers) && selectedMembers.length > 0 ? (
              selectedMembers.map((member, index) => {
                const isLastInRow = (index + 1) % 4 === 0;
                return (
                  <View 
                    key={member?.id || index} 
                    style={[
                      styles.memberItem,
                      isLastInRow && styles.memberItemLastInRow
                    ]}
                  >
                    <View style={styles.memberAvatar}>
                      <Image
                        source={USER_AVATAR_ICON}
                        style={styles.memberAvatarImage}
                        resizeMode="cover"
                      />
                    </View>
                    <Text style={styles.memberName} numberOfLines={1}>
                      {member?.name || 'Unknown'}
                    </Text>
                  </View>
                );
              })
            ) : (
              <View style={styles.emptyMembersContainer}>
                <Text style={styles.emptyMembersText}>No members selected</Text>
              </View>
            )}
          </View>
        </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Create Group Button - Outside KeyboardAvoidingView to stay fixed */}
      <View 
        style={[
          styles.buttonContainerWrapper,
          keyboardHeight > 0 && { 
            bottom: keyboardHeight + 10
          }
        ]} 
        pointerEvents="box-none"
      >
        <LinearGradient
          colors={['#0C0E16', '#0B1316', 'rgba(10, 26, 9, 0.4)', '#0A0E16']}
          start={{ x: 0, y: 1 }}
          end={{ x: 0, y: 0 }}
          locations={[0, 0.3, 0.7, 1]}
          style={styles.buttonContainer}
          pointerEvents="box-none"
        >
          {keyboardHeight > 0 ? (
            <View style={[styles.buttonWrapper, { paddingBottom: verticalScale(16) }]}>
              <GradientButton
                title="Create Group"
                onPress={onCreateGroup}
                disabled={!groupName.trim()}
              />
            </View>
          ) : (
            <SafeAreaView edges={['bottom']} style={[styles.buttonSafeArea, { paddingBottom: insets.bottom + verticalScale(16) }]}>
              <View style={styles.buttonWrapper}>
                <GradientButton
                  title="Create Group"
                  onPress={onCreateGroup}
                  disabled={!groupName.trim()}
                />
              </View>
            </SafeAreaView>
          )}
        </LinearGradient>
      </View>
    </View>
  );
};

export default CreateGroupDetailsView;

