import AsyncStorage from '@react-native-async-storage/async-storage';

const VOTED_POLLS_KEY = '@voted_polls_cache';

// Structure: { [pollId]: optionId }
export const trackVotedPoll = async (pollId: string | number, optionId: string | number) => {
    try {
        const stored = await AsyncStorage.getItem(VOTED_POLLS_KEY);
        let votedPollsMap: Record<string, string> = {};

        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed)) {
                // Backward compatibility: convert old array to object
                parsed.forEach(id => { votedPollsMap[String(id)] = 'true'; });
            } else {
                votedPollsMap = parsed;
            }
        }

        votedPollsMap[String(pollId)] = String(optionId);
        await AsyncStorage.setItem(VOTED_POLLS_KEY, JSON.stringify(votedPollsMap));
    } catch (error) {
        console.error('Error tracking voted poll:', error);
    }
};

export const getVotedPollsData = async (): Promise<Record<string, string>> => {
    try {
        const stored = await AsyncStorage.getItem(VOTED_POLLS_KEY);
        if (!stored) return {};
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
            const map: Record<string, string> = {};
            parsed.forEach(id => { map[String(id)] = 'true'; });
            return map;
        }
        return parsed;
    } catch (error) {
        console.error('Error getting voted polls data:', error);
        return {};
    }
};

export const getVotedChoice = async (pollId: string | number): Promise<string | undefined> => {
    const data = await getVotedPollsData();
    const choice = data[String(pollId)];
    return choice === 'true' ? undefined : choice;
};

export const isPollVoted = async (pollId: string | number): Promise<boolean> => {
    const data = await getVotedPollsData();
    return data[String(pollId)] !== undefined;
};

export const clearVotedPollsData = async () => {
    try {
        await AsyncStorage.removeItem(VOTED_POLLS_KEY);
    } catch (error) {
        console.error('Error clearing voted polls data:', error);
    }
};
