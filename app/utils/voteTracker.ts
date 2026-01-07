import AsyncStorage from '@react-native-async-storage/async-storage';

const VOTED_POLLS_KEY = '@voted_polls_cache';

export const trackVotedPoll = async (pollId: string | number) => {
    try {
        const stored = await AsyncStorage.getItem(VOTED_POLLS_KEY);
        const votedPolls = stored ? JSON.parse(stored) : [];
        if (!votedPolls.includes(String(pollId))) {
            votedPolls.push(String(pollId));
            await AsyncStorage.setItem(VOTED_POLLS_KEY, JSON.stringify(votedPolls));
        }
    } catch (error) {
        console.error('Error tracking voted poll:', error);
    }
};

export const getVotedPolls = async (): Promise<string[]> => {
    try {
        const stored = await AsyncStorage.getItem(VOTED_POLLS_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Error getting voted polls:', error);
        return [];
    }
};

export const isPollVoted = async (pollId: string | number): Promise<boolean> => {
    const votedPolls = await getVotedPolls();
    return votedPolls.includes(String(pollId));
};
