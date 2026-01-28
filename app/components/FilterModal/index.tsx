import React from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { moderateScale } from '../../utils/scale';
import { colors } from '../../theme/colors';

interface FilterOption {
  id: string | number;
  name: string;
}

interface FilterModalProps {
  visible: boolean;
  activeTab: 'sort' | 'dateRange' | 'categories';
  selectedCategories: string[];
  selectedSort?: string;
  selectedDateRange?: string;
  filterOptions?: {
    sort?: any[]; // API returns 'sort'
    sort_options?: any[]; // Fallback
    date_range?: any[]; // API returns 'date_range'
    date_ranges?: any[]; // Fallback
    categories?: any[];
  } | null;
  onClose: () => void;
  onClearAll: () => void;
  onApply: () => void;
  onTabPress: (tab: 'sort' | 'dateRange' | 'categories') => void;
  onCategoryToggle: (category: string) => void;
  onSortSelect?: (sortId: string) => void;
  onDateRangeSelect?: (rangeId: string) => void;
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
  selectedSort,
  selectedDateRange,
  filterOptions,
  onClose,
  onClearAll,
  onApply,
  onTabPress,
  onCategoryToggle,
  onSortSelect,
  onDateRangeSelect,
}) => {
  const renderFilterContent = () => {
    if (activeTab === 'categories') {
      const categoriesList = filterOptions?.categories || [];
      return (
        <ScrollView style={styles.categoryList} showsVerticalScrollIndicator={false}>
          {categoriesList.map((item) => {
            const categoryName = typeof item === 'string'
              ? item
              : (item.name || item.title || item.label || item.category || item.value || 'Unknown');
            const isSelected = selectedCategories.includes(categoryName);
            return (
              <TouchableOpacity
                key={categoryName}
                style={styles.categoryItem}
                onPress={() => onCategoryToggle(categoryName)}
                activeOpacity={0.7}
              >
                <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                  {isSelected && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.categoryText}>{categoryName}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      );
    } else if (activeTab === 'sort') {
      const sortList = filterOptions?.sort || filterOptions?.sort_options || [];
      return (
        <ScrollView style={styles.categoryList} showsVerticalScrollIndicator={false}>
          {sortList.map((option: any) => {
            const id = option.id || option.value;
            const name = option.name || option.label || option.value;
            const isSelected = selectedSort === String(id);
            return (
              <TouchableOpacity
                key={String(id)}
                style={styles.categoryItem}
                onPress={() => onSortSelect?.(String(id))}
                activeOpacity={0.7}
              >
                <View style={[styles.checkbox, isSelected && styles.checkboxSelected, { borderRadius: moderateScale(10) }]}>
                  {isSelected && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.categoryText}>{name}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      );
    } else if (activeTab === 'dateRange') {
      const dateList = filterOptions?.date_range || filterOptions?.date_ranges || [];
      return (
        <ScrollView style={styles.categoryList} showsVerticalScrollIndicator={false}>
          {dateList.map((range: any) => {
            const id = range.id || range.value;
            const name = range.name || range.label || range.value;
            const isSelected = selectedDateRange === String(id);
            return (
              <TouchableOpacity
                key={String(id)}
                style={styles.categoryItem}
                onPress={() => onDateRangeSelect?.(String(id))}
                activeOpacity={0.7}
              >
                <View style={[styles.checkbox, isSelected && styles.checkboxSelected, { borderRadius: moderateScale(10) }]}>
                  {isSelected && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.categoryText}>{name}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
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
              colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]} // Blue to Green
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


