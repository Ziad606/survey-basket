export const environment = {
  production: false,
  // apiBaseUrl: 'https://survey-basket-app.runasp.net/',
  apiBaseUrl: 'https://localhost:7170/api',
  polls: {
    addPoll: 'Polls',
    getPolls: 'polls',
    getPollById: (id: number) => `/polls/${id}`,
  },
  questions: {
    getQuestions: (pollId: number) => `polls/${pollId}/Questions`,
    addQuestion: (pollId: number) => `polls/${pollId}/Questions`,
  },
  votes: {
    addVote: (pollId: number) => `polls/${pollId}/vote`,
  },
  results: {
    getResults: (pollId: number) =>
      `polls/${pollId}/Results/votes-per-question`,
  },
};
