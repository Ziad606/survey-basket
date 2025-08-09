import { AddPollRequest } from './add-poll-request';

export interface GetPollResponse extends AddPollRequest {
  id: number;
  isPublished: boolean;
}
