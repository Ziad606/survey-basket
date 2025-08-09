import { ResultAnswer } from './result-answer';

export interface GetResultsResponse {
  question: string;
  answers: Array<ResultAnswer>;
}
