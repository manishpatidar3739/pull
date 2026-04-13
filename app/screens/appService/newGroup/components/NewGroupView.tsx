import React from 'react';
import { View, Text, TouchableOpacity, FlatList, Image, ListRenderItem, ActivityIndicator, TextInput } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { BACK_GREY_ICON, SEARCH_ICON, NEW_COMMUNITY_ICON } from '../../../../theme/constantImages';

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
  isCommunity?: boolean;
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
  isCommunity = false,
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
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <Image source={BACK_GREY_ICON} style={styles.backIcon} />
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>
              {isCommunity 
                ? (isNewChat ? 'New Community' : 'Add Members') 
                : (isNewChat ? 'New Chat' : 'New Group')}
            </Text>
            {!isNewChat && (
              <Text style={styles.headerSubtitle}>
                {isCommunity ? 'Add community members' : 'Add members'}
              </Text>
            )}
          </View>
        </View>
      </LinearGradient>

      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Search Bar Outside Header */}
      <View style={styles.searchBarContainer}>
        <View style={styles.searchBar}>
          <Image source={SEARCH_ICON} style={styles.searchIcon} />
          <TextInput
            ref={inputRef}
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={onSearchChange}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => onSearchChange('')}
              activeOpacity={0.7}
            >
              <View style={styles.clearButtonCircle}>
                <Text style={styles.clearButtonText}>✕</Text>
              </View>
            </TouchableOpacity>
          )}
        </View>
      </View>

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
