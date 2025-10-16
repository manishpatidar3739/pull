import React from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';

interface FilterModalProps {
  visible: boolean;
  activeTab: 'sort' | 'dateRange' | 'categories';
  selectedCategories: string[];
  onClose: () => void;
  onClearAll: () => void;
  onApply: () => void;
  onTabPress: (tab: 'sort' | 'dateRange' | 'categories') => void;
  onCategoryToggle: (category: string) => void;
}

const categories = [
  'General',
  'Work / Productivity',
  'Entertainment',
  'Education / Learning',
  'Lifestyle / Health',
  'Sports',
  'Technology',
];

const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  activeTab,
  selectedCategories,
  onClose,
  onClearAll,
  onApply,
  onTabPress,
  onCategoryToggle,
}) => {
  const renderFilterContent = () => {
    if (activeTab === 'categories') {
      return (
        <ScrollView style={styles.categoryList} showsVerticalScrollIndicator={false}>
          {categories.map((category) => {
            const isSelected = selectedCategories.includes(category);
            return (
              <TouchableOpacity
                key={category}
                style={styles.categoryItem}
                onPress={() => onCategoryToggle(category)}
                activeOpacity={0.7}
              >
                <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                  {isSelected && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.categoryText}>{category}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      );
    } else if (activeTab === 'sort') {
      return (
        <View style={styles.placeholderContent}>
          <Text style={styles.placeholderText}>Sort options coming soon</Text>
        </View>
      );
    } else if (activeTab === 'dateRange') {
      return (
        <View style={styles.placeholderContent}>
          <Text style={styles.placeholderText}>Date range picker coming soon</Text>
        </View>
      );
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Filter</Text>
            <TouchableOpacity onPress={onClearAll}>
              <Text style={styles.clearAllText}>Clear All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          {/* Content */}
          <View style={styles.content}>
            {/* Left Sidebar */}
            <View style={styles.sidebar}>
              <TouchableOpacity
                style={[
                  styles.sidebarItem,
                  activeTab === 'sort' && styles.sidebarItemActive,
                ]}
                onPress={() => onTabPress('sort')}
              >
                <Text
                  style={[
                    styles.sidebarText,
                    activeTab === 'sort' && styles.sidebarTextActive,
                  ]}
                >
                  Sort
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.sidebarItem,
                  activeTab === 'dateRange' && styles.sidebarItemActive,
                ]}
                onPress={() => onTabPress('dateRange')}
              >
                <Text
                  style={[
                    styles.sidebarText,
                    activeTab === 'dateRange' && styles.sidebarTextActive,
                  ]}
                >
                  Date Range
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.sidebarItem,
                  activeTab === 'categories' && styles.sidebarItemActive,
                ]}
                onPress={() => onTabPress('categories')}
              >
                <Text
                  style={[
                    styles.sidebarText,
                    activeTab === 'categories' && styles.sidebarTextActive,
                  ]}
                >
                  Categories
                </Text>
              </TouchableOpacity>
            </View>

            {/* Right Content */}
            <View style={styles.rightContent}>{renderFilterContent()}</View>
          </View>

          <View style={styles.divider} />

          {/* Footer Buttons */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>

            <LinearGradient
              colors={['#3B82F6', '#10B981']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.applyButton}
            >
              <TouchableOpacity
                style={styles.applyButtonInner}
                onPress={onApply}
                activeOpacity={0.8}
              >
                <Text style={styles.applyButtonText}>Apply</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default FilterModal;


