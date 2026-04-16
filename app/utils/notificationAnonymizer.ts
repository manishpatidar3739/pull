import { Platform } from 'react-native';

export type NotificationType = 'like' | 'comment' | 'mention' | 'share' | 'follow' | 'favorite' | 'friend_request' | 'poll_activity' | string;

export interface AnonymizedContent {
  title: string;
  message: string;
}

/**
 * Anonymizes notification content based on type.
 * Ensures natural phrasing like "A user liked your Pull".
 */
export function getAnonymizedContent(
  type: NotificationType,
  rawTitle: string,
  rawMessage: string,
  username?: string
): AnonymizedContent {
  // Comments always show real name
  if (type === 'comment') {
    return { title: rawTitle, message: rawMessage };
  }

  let title = rawTitle;
  let message = rawMessage;

  // Anonymize the title if it starts with a username
  // For background notifications, the title often has "manish01 Liked your..."
  const cleanTitle = (t: string) => {
    if (!t) return 'New Notification';
    // If we have a username, and the title starts with that username, keep it or use a natural phrase
    if (username && t.startsWith(username)) return t;
    // If it starts with "New " or "A user ", it's already anonymized/generic
    if (t.startsWith('New ') || t.startsWith('A user ')) return t;
    return t;
  };

  const cleanMessage = (m: string, t: NotificationType) => {
    if (!m) return '';
    
    // If we have a username, keep it; otherwise use "a new user" as per client feedback
    const subject = username || 'a new user';

    // Type-specific natural phrasing
    switch (t) {
      case 'like':
        if (m.toLowerCase().includes('voted')) return `${subject} voted on your Pull`;
        return `${subject} liked your Pull`;
      case 'follow':
      case 'friend_follow':
      case 'friend_request':
        if (m.toLowerCase().includes('started following')) return `${subject} started following you`;
        return `${subject} started following you`;
      case 'share':
        return `${subject} shared your Pull`;
      case 'favorite':
        return `${subject} favorited your Pull`;
      case 'mention':
        return `${subject} mentioned you`;
      case 'new_poll':
        return `${subject} created a new Pull`;
      default:
        // If we have a username and the message starts with it, keep it
        if (username && m.startsWith(username)) return m;
        // If it starts with "A user", replace it with subject if subject is better
        if (m.startsWith('A user') && username) return m.replace('A user', username);
        return m;
    }
  };

  title = cleanTitle(rawTitle);
  message = cleanMessage(rawMessage, type);

  // Consistency check for titles to avoid "A user Follower"
  if (type === 'follow' || type === 'friend_request') title = 'New Follower';
  if (type === 'like') title = 'New Like on your Pull';
  if (type === 'share') title = 'New Share';
  if (type === 'favorite') title = 'Favorite Poll';

  return { title, message };
}
