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

  // Polls
  POLLS_LIST: 'polls/', // GET for list, POST for create (some docs show /create/)
  CREATE_POLL: 'polls/create/',
  POLL_DETAILS: 'polls/', // Complete with {poll_id}/
  POLL_EDIT: 'polls/', // Complete with {poll_id}/edit/
  POLL_DELETE: 'polls/', // Complete with {poll_id}/delete/
  POLL_CATEGORIES: 'polls/categories/',
  POLL_FAVORITE: 'polls/', // Complete with {poll_id}/favorite/
  POLL_LIKE: 'polls/', // Complete with {poll_id}/like/
  POLL_ENGAGEMENT_START: 'polls/', // Complete with {poll_id}/engagement/start/
  POLL_ENGAGEMENT_END: 'polls/engagement/', // Complete with {engagement_id}/end/

  // Comments
  POLL_COMMENTS: 'polls/', // Complete with {poll_id}/comments/
  CREATE_COMMENT: 'polls/', // Complete with {poll_id}/comments/create/
  COMMENT_DETAILS: 'polls/comments/', // Complete with {comment_id}/
  COMMENT_DELETE: 'polls/comments/', // Complete with {comment_id}/
  COMMENT_LIKE: 'polls/comments/', // Complete with {comment_id}/like/
  COMMENT_REPLY: 'polls/comments/', // Complete with {comment_id}/reply/

  // Other Poll Features
  POLL_OF_THE_DAY: 'polls/get-poll-of-the-day/',
  TRENDING_POLLS: 'polls/trends/',
  FAVORITE_POLLS: 'polls/favorites/',
  POLL_ANALYTICS: 'polls/analytics/overview/',
  POLL_ANALYTICS_DETAILS: 'polls/analytics/poll/', // Complete with {poll_id}/
};

