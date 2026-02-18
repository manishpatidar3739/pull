import React, { useState, useCallback } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import ManageGroupsView, { ManageGroupItem } from './components/ManageGroupsView';

const ManageGroupsScreen: React.FC = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const routeParams = (route.params as any) || {};

    const [groups, setGroups] = useState<ManageGroupItem[]>([
        {
            id: 'announcements',
            name: 'Announcements',
            subtext: 'Announcement group',
        },
        {
            id: 'general',
            name: 'General',
            subtext: 'You',
        }
    ]);

    const handleDone = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    const handleCreateNewGroup = useCallback(() => {
        // Navigate to NewGroup with community context
        // @ts-ignore
        navigation.navigate('NewGroup', {
            isCommunityGroup: true,
            communityId: routeParams.communityId
        });
    }, [navigation, routeParams.communityId]);

    const handleAddExistingGroup = useCallback(() => {
        console.log('Add existing group');
    }, []);

    const handleEditGroup = useCallback((group: ManageGroupItem) => {
        console.log('Edit group:', group.name);
    }, []);

    return (
        <ManageGroupsView
            groups={groups}
            currentCount={groups.length}
            maxCount={101}
            onDone={handleDone}
            onCreateNewGroup={handleCreateNewGroup}
            onAddExistingGroup={handleAddExistingGroup}
            onEditGroup={handleEditGroup}
        />
    );
};

export default ManageGroupsScreen;
