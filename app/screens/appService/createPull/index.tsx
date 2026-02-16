import React, { useState, useEffect, useContext, useCallback } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CreatePullView from './components/CreatePullView';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { UserContext } from '../../../utils/UserContext';

export interface Category {
  id: number;
  name: string;
  description?: string;
  polls_count?: number;
  created_at?: string;
}

export interface CreatePullFormData {
  question: string;
  options: string[];
  categories: Category[];
  visibility: 'public' | 'friends' | 'anonymous' | '';
  poll_of_the_day?: boolean;
}

const CreatePullScreen = ({ navigation, route }: any) => {
  const { userData }: any = useContext(UserContext);
  const routeParams = route.params || {};
  const { fromChat, roomId, roomType } = routeParams;

  const [formData, setFormData] = useState<CreatePullFormData>({
    question: '',
    options: ['', ''],
    categories: [],
    visibility: fromChat ? 'public' : '',
    poll_of_the_day: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [apiCategories, setApiCategories] = useState<Category[]>([]);

  const fetchCategories = useCallback(async () => {
    if (!userData?.data?.tokens?.access) return;
    try {
      const headers = { Authorization: `Bearer ${userData.data.tokens.access}` };
      const response = await apiCall('GET', apiEndPoints.POLL_CATEGORIES, null, headers);
      if (response?.status === 200) {
        setApiCategories(response.data?.categories || []);
      }
    } catch (error) {
      console.error('Fetch categories error:', error);
    }
  }, [userData]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleCategoryPickerClose = () => {
    setShowCategoryPicker(false);
  };

  const handleSubmit = async (values: CreatePullFormData) => {
    if (!userData?.data?.tokens?.access) {
      showCustomAlertMessage('Error', 'You are not authenticated', 'danger');
      return;
    }

    setIsLoading(true);

    try {
      const headers = {
        Authorization: `Bearer ${userData.data.tokens.access}`,
        'Content-Type': 'application/json',
      };

      // Filter out empty options and map to API structure
      const choices = values.options
        .filter((opt) => opt && opt.trim().length > 0)
        .map((text) => ({ text: text.trim() }));

      // Map categories to IDs
      const category_ids = values.categories.map((cat) => cat.id);

      const payload: any = {
        question: values.question.trim(),
        choices: choices,
        visibility: values.visibility,
        poll_of_the_day: values.poll_of_the_day || false,
      };

      if (category_ids.length > 0) {
        payload.category_id = category_ids[0];
        payload.category_ids = category_ids;
      }

      const response = await apiCall('POST', apiEndPoints.CREATE_POLL, payload, headers);

      if (response?.status === 201 || response?.status === 200) {
        showCustomAlertMessage('Success', 'Your Pull has been posted!', 'success');
        const newPollId = response.data?.poll_id || response.data?.id;

        if (fromChat && newPollId) {
          try {
            // Share poll to the room
            await apiCall('POST', apiEndPoints.SHARE_POLL, {
              poll_id: newPollId,
              platform: 'in_app_chat',
              room_id: roomId,
              room_type: roomType
            }, headers);
          } catch (shareError) {
            console.error('Error sharing poll to chat:', shareError);
          }
        }

        setFormData({
          question: '',
          options: ['', ''],
          categories: [],
          visibility: '',
          poll_of_the_day: false,
        });

        navigation.goBack();
      } else {
        const errorData = response?.data;
        let errorMsg = 'Failed to create pull. Please try again.';
        if (errorData) {
          // Flatten errors if they are objects
          if (typeof errorData === 'object') {
            errorMsg = Object.values(errorData).flat().join(', ') || errorMsg;
          } else if (typeof errorData === 'string') {
            errorMsg = errorData;
          }
        }
        showCustomAlertMessage('Error', errorMsg, 'danger');
      }
    } catch (error: any) {
      console.error('Create pull error:', error);
      showCustomAlertMessage('Error', error?.message || 'Failed to create pull. Please try again.', 'danger');
    } finally {
      setIsLoading(false);
    }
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
          <CreatePullView
            formData={formData}
            isLoading={isLoading}
            showCategoryPicker={showCategoryPicker}
            categories={apiCategories}
            onBack={handleBack}
            onCategoryPress={() => setShowCategoryPicker(true)}
            onCategoryPickerClose={handleCategoryPickerClose}
            onSubmit={handleSubmit}
            fromChat={fromChat}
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

export default CreatePullScreen;

