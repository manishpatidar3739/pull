export default {
  // Authentication
  USER_SIGNIN: 'users/auth/login/',
  USER_SIGNUP: 'users/auth/register/send-otp/',
  USER_VERIFY: 'users/auth/register/verify-otp/',
  USER_REGISTER: 'users/auth/register/',
  FORGOT_PASSWORD: 'users/auth/forgot-password/',
  CHANGE_PASSWORD_VERIFY: 'users/change-password/verify/',
  VERIFY_FORGOT_PASSWORD: 'users/auth/reset-password/',
  VERIFY_RESET_PASSWORD_OTP: 'users/auth/reset-password/verify-otp/',
  CHANGE_PASSWORD: 'users/change-password/',

  USER_PROFILE: 'users/profile/',
  USER_POLLS: 'users/', // Complete with user_id/polls/
  OTHER_USER_PROFILE: (user_id: string | number) => `users/${user_id}/profile-with-polls/`,
  USER_SOCIAL_LOGIN: 'users/auth/social-login/',
  USER_APPLE_LOGIN: 'users/auth/apple/login/',
  USER_GOOGLE_CALLBACK: 'users/auth/google/login/',
  USER_BLOCK: (user_id: string | number) => `users/${user_id}/block/`,
  USER_UNBLOCK: (user_id: string | number) => `users/${user_id}/unblock/`,
  BLOCKED_USERS_LIST: 'users/blocked/',

  // Polls
  POLLS_LIST: 'polls/', // GET for list, POST for create
  CREATE_POLL: 'polls/create/',
  POLL_DETAILS: (poll_id: string | number) => `polls/${poll_id}/`,
  POLL_EDIT: (poll_id: string | number) => `polls/${poll_id}/edit/`,
  POLL_DELETE: (poll_id: string | number) => `polls/${poll_id}/delete/`,
  POLL_VOTE: (poll_id: string | number) => `polls/${poll_id}/vote/`,
  POLL_CATEGORIES: 'polls/categories/',
  POLL_BY_CATEGORY: (category_id: string | number) => `polls/categories/${category_id}/polls/`,
  POLL_FAVORITE: (poll_id: string | number) => `polls/${poll_id}/favorite/`,
  POLL_LIKE: (poll_id: string | number) => `polls/${poll_id}/like/`,
  POLL_ENGAGEMENT_START: (poll_id: string | number) => `polls/${poll_id}/engagement/start/`,
  POLL_ENGAGEMENT_END: (engagement_id: string | number) => `polls/engagement/${engagement_id}/end/`,
  POLL_REPORT: (poll_id: string | number) => `polls/${poll_id}/report/`,
  POLL_NOT_INTERESTED: (poll_id: string | number) => `polls/${poll_id}/not-interested/`,

  // Comments
  POLL_COMMENTS: (poll_id: string | number) => `polls/${poll_id}/comments/`,
  CREATE_COMMENT: (poll_id: string | number) => `polls/${poll_id}/comments/create/`,
  COMMENT_DETAILS: (comment_id: string | number) => `polls/comments/${comment_id}/`,
  COMMENT_DELETE: (comment_id: string | number) => `polls/comments/${comment_id}/`,
  COMMENT_LIKE: (comment_id: string | number) => `polls/comments/${comment_id}/like/`,
  COMMENT_REPLY: (comment_id: string | number) => `polls/comments/${comment_id}/reply/`,

  // Other Poll Features
  POLL_OF_THE_DAY: 'polls/get-poll-of-the-day/',
  TRENDING_POLLS: 'polls/trends/',
  FAVORITE_POLLS: 'polls/likes/',
  POLL_ANALYTICS: 'polls/analytics/overview/',
  POLL_ANALYTICS_DETAILS: 'polls/analytics/poll/', // Complete with {poll_id}/
  USERS_LIST: 'users/users/',
  FOLLOW_USER: (user_id: string | number) => `users/${user_id}/follow/`,
  UNFOLLOW_USER: (user_id: string | number) => `users/${user_id}/unfollow/`,
  FOLLOW_TOGGLE: 'users/profile/follow-toggle/',
  USER_FOLLOWERS: (user_id: string | number) => `users/users/${user_id}/followers/`,
  USER_FOLLOWING: (user_id: string | number) => `users/users/${user_id}/following/`,
  FRIEND_POLLS: 'polls/friend-polls/',
  FRIENDS_LIST: 'users/friends/',
  REPORT_ISSUE: 'users/report-issue/',
  REPORT_USER: 'users/report-user/',
  MY_STATS: 'users/me/stats/',
  POLL_FILTERS: 'polls/poll-filters/',

  // Sharing
  SHARE_PROFILE: 'users/profile/share/',
  SHARE_POLL: 'polls/share/',

  // Account Management
  DELETE_ACCOUNT: 'users/account/delete/',

  // Notifications
  NOTIFICATION_SETTINGS_TOGGLE: 'notifications/settings/toggle/',
  NOTIFICATIONS_LIST: 'notifications/',
  MARK_NOTIFICATION_READ: (id?: string | number) => id ? `notifications/${id}/read/` : 'notifications/read-all/',
  CLEAR_ALL_NOTIFICATIONS: 'notifications/clear-all/',
};

