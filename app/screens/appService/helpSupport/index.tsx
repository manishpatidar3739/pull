import React, { useState } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import HelpSupportView from './components/HelpSupportView';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  isExpanded: boolean;
}

const HelpSupportScreen = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState<'faqs' | 'support'>('faqs');
  const [faqs, setFaqs] = useState<FAQItem[]>([
    {
      id: '1',
      question: 'What is Lorem Ipsum?',
      answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.',
      isExpanded: false,
    },
    {
      id: '2',
      question: 'What is Lorem Ipsum?',
      answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
      isExpanded: false,
    },
    {
      id: '3',
      question: 'What is Lorem Ipsum?',
      answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
      isExpanded: false,
    },
    {
      id: '4',
      question: 'What is Lorem Ipsum?',
      answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.',
      isExpanded: false,
    },
    {
      id: '5',
      question: 'What is Lorem Ipsum?',
      answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
      isExpanded: false,
    },
    {
      id: '6',
      question: 'What is Lorem Ipsum?',
      answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
      isExpanded: false,
    },
    {
      id: '7',
      question: 'What is Lorem Ipsum?',
      answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
      isExpanded: false,
    },
    {
      id: '8',
      question: 'What is Lorem Ipsum?',
      answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      isExpanded: false,
    },
  ]);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleTabChange = (tab: 'faqs' | 'support') => {
    setActiveTab(tab);
  };

  const handleFAQToggle = (id: string) => {
    setFaqs(prevFaqs =>
      prevFaqs.map(faq =>
        faq.id === id ? { ...faq, isExpanded: !faq.isExpanded } : faq
      )
    );
  };

  // Render FAQ Item
  const renderFAQItem = ({ item }: { item: FAQItem }) => {
    return (
      <View key={item.id} style={{ marginBottom: 12 }}>
        {/* This will be implemented in the view component */}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        locations={[0, 0.5, 1]}
        style={styles.gradient}
      >
        <View style={styles.safeArea}>
          <HelpSupportView
            activeTab={activeTab}
            faqs={faqs}
            onBack={handleBack}
            onTabChange={handleTabChange}
            onFAQToggle={handleFAQToggle}
          />
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#022D5B',
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
});

export default HelpSupportScreen;

