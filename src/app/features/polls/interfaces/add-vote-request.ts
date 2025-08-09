import { Vote } from './vote';

export interface AddVoteRequest {
  answers: Array<Vote>;
}
