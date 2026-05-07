import React, { useState, useEffect, useContext, useCallback } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CreatePullView from './components/CreatePullView';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { UserContext } from '../../../utils/UserContext';
import { useChatSocket } from '../../../utils/useChatSocket';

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
  allow_change_vote?: boolean;
  allow_multiple_votes?: boolean;
  max_votes_per_user?: number;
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
    allow_change_vote: false,
    allow_multiple_votes: false,
    max_votes_per_user: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [apiCategories, setApiCategories] = useState<Category[]>([]);

  const { isConnected, sendMessage } = useChatSocket(
    roomId,
    userData?.data?.tokens?.access,
    roomType
  );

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

    if (values.allow_multiple_votes && values.max_votes_per_user === 0) {
      showCustomAlertMessage('Error', 'Please select how many possible answers', 'danger');
      return;
    }

    setIsLoading(true);

    try {
      const headers = {
        Authorization: `Bearer ${userData.data.tokens.access}`,
        'Content-Type': 'application/json',
      };

      // Filter out empty options
      const choices = values.options
        .filter((opt) => opt && opt.trim().length > 0)
        .map((text) => text.trim());

      let response: any;
      if (fromChat) {
        // Create poll from REST API as requested (Send to Chat)
        const choicesPayload = choices.map((text) => ({ text: text }));
        const payload: any = {
          question: values.question.trim(),
          choices: choicesPayload,
          is_chat_poll: true,
          room_id: roomId,
          room_type: roomType,
          allow_change_vote: values.allow_change_vote,
          allow_multiple_votes: values.allow_multiple_votes,
          max_votes_per_user: values.allow_multiple_votes ? values.max_votes_per_user : 1,
          visibility: values.visibility,
        };

        response = await apiCall('POST', apiEndPoints.CREATE_POLL, payload, headers);
      } else {
        // Original logic for creating a general poll (Untouched)
        const choicesPayload = choices.map((text) => ({ text: text }));
        const category_ids = values.categories.map((cat) => cat.id);

        const payload: any = {
          question: values.question.trim(),
          choices: choicesPayload,
          visibility: values.visibility,
          poll_of_the_day: values.poll_of_the_day || false,
          allow_change_vote: values.allow_change_vote,
          allow_multiple_votes: values.allow_multiple_votes,
          max_votes_per_user: values.allow_multiple_votes ? values.max_votes_per_user : 1,
        };

        if (category_ids.length > 0) {
          payload.category_id = category_ids[0];
          payload.category_ids = category_ids;
        }

        response = await apiCall('POST', apiEndPoints.CREATE_POLL, payload, headers);
      }

      if (response?.status === 201 || response?.status === 200) {
        showCustomAlertMessage('Success', fromChat ? 'Pull sent to chat!' : 'Your Pull has been posted!', 'success');

        setFormData({
          question: '',
          options: ['', ''],
          categories: [],
          visibility: '',
          poll_of_the_day: false,
          allow_change_vote: false,
          allow_multiple_votes: false,
          max_votes_per_user: 0,
        });

        navigation.goBack();
      } else {
        const errorData = response?.data;
        let errorMsg = 'Failed to create pull. Please try again.';
        if (errorData) {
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

