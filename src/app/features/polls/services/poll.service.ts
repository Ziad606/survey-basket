import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse } from '@core/interfaces/api-response';
import { Observable } from 'rxjs';
import { GetPollResponse } from '../interfaces/get-poll-response';
import { GetQuestionResponse } from '../interfaces/get-question-response';
import { GetResultsResponse } from '../interfaces/get-results-response';
import { AddPollRequest } from '../interfaces/add-poll-request';
import { AddQuestionRequest } from '../interfaces/add-question-request';
import { AddVoteRequest } from '../interfaces/add-vote-request';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class PollService {
  baseUrl: string = environment.apiBaseUrl;
  constructor(private http: HttpClient) {}

  getPolls(): Observable<ApiResponse<GetPollResponse[]>> {
    const getPollsApi = `${this.baseUrl}/${environment.polls.getPolls}`;
    return this.http.get<ApiResponse<GetPollResponse[]>>(getPollsApi);
  }

  getPoll(pollId: number): Observable<ApiResponse<GetPollResponse>> {
    const getPollApi = `${this.baseUrl}${environment.polls.getPollById(
      pollId
    )}`;
    return this.http.get<ApiResponse<GetPollResponse>>(getPollApi);
  }

  addPoll(poll: AddPollRequest): Observable<ApiResponse<GetPollResponse>> {
    const addPollsApi = `${this.baseUrl}/${environment.polls.addPoll}`;
    return this.http.post<ApiResponse<GetPollResponse>>(addPollsApi, poll);
  }

  addQuestion(
    pollId: number,
    question: AddQuestionRequest
  ): Observable<ApiResponse<GetPollResponse>> {
    const addQuestionApi = `${this.baseUrl}/${environment.questions.addQuestion(
      pollId
    )}`;
    return this.http.post<ApiResponse<GetPollResponse>>(
      addQuestionApi,
      question
    );
  }

  getQuestions(pollId: number): Observable<ApiResponse<GetQuestionResponse>> {
    const getQuestionsApi = `${
      this.baseUrl
    }/${environment.questions.getQuestions(pollId)}`;
    return this.http.get<ApiResponse<GetQuestionResponse>>(getQuestionsApi);
  }

  getResults(pollId: number): Observable<ApiResponse<GetResultsResponse[]>> {
    const getResultsApi = `${this.baseUrl}/${environment.results.getResults(
      pollId
    )}`;
    return this.http.get<ApiResponse<GetResultsResponse[]>>(getResultsApi);
  }

  addVote(pollId: number, votes: AddVoteRequest): Observable<ApiResponse<any>> {
    const addVoteApi = `${this.baseUrl}/${environment.votes.addVote(pollId)}`;
    console.log(addVoteApi);
    console.log(votes);
    debugger;
    return this.http.post<ApiResponse<any>>(addVoteApi, votes);
  }
}
