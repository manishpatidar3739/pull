import React, { useState, useCallback, useContext } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import CommunityHomeView, { CommunityGroup } from './components/CommunityHomeView';
import { UserContext } from '../../../utils/UserContext';

const CommunityHomeScreen: React.FC = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const routeParams = (route.params as any) || {};
    const { userData }: any = useContext(UserContext);

    const [communityName, setCommunityName] = useState(routeParams.contactName || 'Community');
    const communityId = routeParams.roomId || '';

    // Mocking groups for now to match screenshot
    const [groups, setGroups] = useState<CommunityGroup[]>([
        {
            id: 'announcements',
            name: 'Announcements',
            lastMessage: 'Add members to start chatting',
            timestamp: '10:43 AM',
        },
        {
            id: 'general',
            name: 'General',
            lastMessage: 'Add members to start chatting',
            timestamp: '10:43 AM',
        }
    ]);

    const handleBack = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    const handleMenuPress = useCallback(() => {
        console.log('Menu pressed');
    }, []);

    const handleAddGroup = useCallback(() => {
        // @ts-ignore
        navigation.navigate('ManageGroups', {
            communityId,
            communityName
        });
    }, [navigation, communityId, communityName]);

    const handleGroupPress = useCallback((group: CommunityGroup) => {
        // Navigate to Chat for the specific group
        // @ts-ignore
        navigation.navigate('Chat', {
            contactName: group.name,
            roomId: group.id,
            isGroupChat: true,
            type: 'group'
        });
    }, [navigation]);

    return (
        <CommunityHomeView
            communityName={communityName}
            groups={groups}
            onBack={handleBack}
            onMenuPress={handleMenuPress}
            onAddGroup={handleAddGroup}
            onGroupPress={handleGroupPress}
        />
    );
};

export default CommunityHomeScreen;
