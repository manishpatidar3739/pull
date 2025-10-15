import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Platform,
  FlatList,
  ListRenderItem,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BACK_GREY_ICON, DROPDOWN_ICON } from '../../../../theme/constantImages';
import { FAQItem } from '../index';
import { styles } from './styles';

interface HelpSupportViewProps {
  activeTab: 'faqs' | 'support';
  faqs: FAQItem[];
  onBack: () => void;
  onTabChange: (tab: 'faqs' | 'support') => void;
  onFAQToggle: (id: string) => void;
}

const HelpSupportView: React.FC<HelpSupportViewProps> = ({
  activeTab,
  faqs,
  onBack,
  onTabChange,
  onFAQToggle,
}) => {
  const renderFAQItem: ListRenderItem<FAQItem> = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.faqCard}
        onPress={() => onFAQToggle(item.id)}
        activeOpacity={0.8}
      >
        <View style={styles.faqHeader}>
          <Text style={styles.faqQuestion}>{item.question}</Text>
          <Image
            source={DROPDOWN_ICON}
            style={[
              styles.faqIcon,
              item.isExpanded && styles.faqIconExpanded,
            ]}
          />
        </View>
        {item.isExpanded && (
          <View style={styles.faqAnswerContainer}>
            <Text style={styles.faqAnswer}>{item.answer}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const keyExtractor = (item: FAQItem) => item.id;

  return (
    <>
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
          <Text style={styles.headerTitle}>Help & Support</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>
      
      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabChange('faqs')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'faqs' && styles.tabTextActive,
            ]}
          >
            FAQ'S
          </Text>
          {activeTab === 'faqs' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabChange('support')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'support' && styles.tabTextActive,
            ]}
          >
            Support
          </Text>
          {activeTab === 'support' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
      </View>

      {/* Tab Border */}
      <View style={styles.tabBorder} />

      {/* Content */}
      {activeTab === 'faqs' ? (
        <FlatList
          data={faqs}
          renderItem={renderFAQItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.flatListContent}
          showsVerticalScrollIndicator={false}
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={5}
          removeClippedSubviews={Platform.OS === 'android'}
        />
      ) : (
        <View style={styles.supportContainer}>
          <Text style={styles.supportText}>Support content coming soon...</Text>
        </View>
      )}
    </>
  );
};

export default HelpSupportView;

