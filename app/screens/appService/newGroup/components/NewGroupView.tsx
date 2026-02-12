import React from 'react';
import { View, Text, TouchableOpacity, FlatList, Image, ListRenderItem, ActivityIndicator, TextInput } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { BACK_GREY_ICON, SEARCH_ICON } from '../../../../theme/constantImages';

export interface Contact {
  id: string;
  name: string;
  bio: string;
  avatar: string | null;
  isSelected: boolean;
}

interface NewGroupViewProps {
  contacts: Contact[];
  searchQuery: string;
  onSearchChange: (text: string) => void;
  onBack: () => void;
  onSearchPress: () => void;
  onContactToggle: (contactId: string) => void;
  onSelectMembers: () => void;
  renderContactItem: ListRenderItem<Contact>;
  selectedCount: number;
  isLoading?: boolean;
  isSearchActive?: boolean;
  isNewChat?: boolean;
}

const NewGroupView: React.FC<NewGroupViewProps> = ({
  contacts,
  searchQuery,
  onSearchChange,
  onBack,
  onSearchPress,
  onContactToggle,
  onSelectMembers,
  renderContactItem,
  selectedCount,
  isLoading = false,
  isSearchActive = false,
  isNewChat = false,
}) => {
  const inputRef = React.useRef<TextInput>(null);

  React.useEffect(() => {
    if (isSearchActive && !isNewChat) {
      // Small delay to ensure the component is fully mounted in Fabric
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isSearchActive, isNewChat]);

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
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={onBack}
              activeOpacity={0.7}
            >
              <Image source={BACK_GREY_ICON} style={styles.backIcon} />
            </TouchableOpacity>

            <View style={styles.headerContent}>
              {isSearchActive && !isNewChat ? (
                <TextInput
                  key="search-input-field"
                  ref={inputRef}
                  style={[styles.headerTitle, { width: 200, padding: 0 }]}
                  placeholder="Search members..."
                  placeholderTextColor="#9ca3af"
                  value={searchQuery}
                  onChangeText={onSearchChange}
                />
              ) : (
                <View key="header-title-container">
                  <Text style={styles.headerTitle}>{isNewChat ? 'New Chat' : 'New Group'}</Text>
                  {!isNewChat && <Text style={styles.headerSubtitle}>Add members</Text>}
                </View>
              )}
            </View>
          </View>

          {!isNewChat && (
            <TouchableOpacity
              style={styles.searchButton}
              // onPress={onSearchPress}
              activeOpacity={0.7}
            >
              {/* <Image source={SEARCH_ICON} style={styles.searchIcon} /> */}
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Contacts List */}
      {isLoading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#ffffff" />
        </View>
      ) : (
        <FlatList
          data={contacts && Array.isArray(contacts) ? contacts : []}
          renderItem={renderContactItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            styles.listContent,
            (!contacts || contacts.length === 0) && styles.emptyListContent,
          ]}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => (
            <View style={styles.emptyContactsContainer}>
              <Text style={styles.emptyContactsText}>No contacts available</Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default NewGroupView;
