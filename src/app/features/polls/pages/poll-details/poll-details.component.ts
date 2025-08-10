import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GetPollResponse } from '@features/polls/interfaces/get-poll-response';
import { GetResultsResponse } from '@features/polls/interfaces/get-results-response';
import { ResultAnswer } from '@features/polls/interfaces/result-answer';
import { AddVoteRequest } from '@features/polls/interfaces/add-vote-request';
import { PollService } from '@features/polls/services/poll.service';
import { Subscription, forkJoin } from 'rxjs';
import { Question } from '@features/polls/interfaces/question';

@Component({
  selector: 'app-poll-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './poll-details.component.html',
  styleUrl: './poll-details.component.scss',
})
export class PollDetailsComponent implements OnInit, OnDestroy {
  private pollService = inject(PollService);
  private subscriptions: Subscription[] = [];
  route = inject(ActivatedRoute);
  router = inject(Router);

  poll: GetPollResponse | undefined = undefined;
  questions: Question[] = [];
  results: GetResultsResponse[] = [];
  selectedAnswers: { [questionId: number]: number } = {};

  loading: boolean = true;
  loadingResults: boolean = false;
  error: string | undefined = undefined;
  isExpired: boolean = false;
  isVoting: boolean = false;
  voteSubmitted: boolean = false;
  showResults: boolean = false;

  constructor() {}

  ngOnInit(): void {
    const pollId = Number(this.route.snapshot.paramMap.get('pollId'));
    this.loadPollDetails(pollId);
  }

  loadPollDetails(pollId: number) {
    this.loading = true;
    this.error = undefined;

    const pollObservable = this.pollService.getPoll(pollId);

    const questionsObservable = this.pollService.getQuestions(pollId);

    this.subscriptions.push(
      forkJoin([pollObservable, questionsObservable]).subscribe({
        next: ([pollResult, questionsResult]) => {
          this.loading = false;

          if (pollResult.isSuccess && pollResult.value) {
            this.poll = pollResult.value;
            this.checkPollExpiration();
          }

          if (questionsResult.isSuccess && questionsResult.value) {
            this.questions = questionsResult.value.items;
          }

          if (!pollResult.isSuccess || !questionsResult.isSuccess) {
            this.error = 'Failed to load poll details';
          }
        },
        error: (error) => {
          this.loading = false;
          this.error = 'Failed to load poll details';
          console.log('Error loading poll details', error);
        },
      })
    );
  }

  loadResults() {
    if (this.showResults || this.loadingResults) return;

    this.loadingResults = true;
    const pollId = Number(this.route.snapshot.paramMap.get('pollId'));

    this.subscriptions.push(
      this.pollService.getResults(pollId).subscribe({
        next: (response) => {
          this.loadingResults = false;
          if (response.isSuccess) {
            this.results = response.value;
            this.showResults = true;
          } else {
            console.log('Error fetching results', response.error);
          }
        },
        error: (error) => {
          this.loadingResults = false;
          console.log('Error fetching results', error);
        },
      })
    );
  }

  checkPollExpiration() {
    if (!this.poll) return;

    const today = new Date().toISOString().split('T')[0];
    const endDate = this.poll.endsAt;

    this.isExpired = endDate < today;
  }

  selectAnswer(questionId: number, answerId: number) {
    if (this.isExpired || this.voteSubmitted) return;
    this.selectedAnswers[questionId] = answerId;
  }

  isAnswerSelected(questionId: number, answerId: number): boolean {
    return this.selectedAnswers[questionId] === answerId;
  }

  canVote(): boolean {
    return !this.isExpired && !this.voteSubmitted && this.questions.length > 0;
  }

  isVoteComplete(): boolean {
    return Object.keys(this.selectedAnswers).length === this.questions.length;
  }

  submitVote() {
    if (!this.canVote() || !this.isVoteComplete()) return;

    this.isVoting = true;
    const pollId = Number(this.route.snapshot.paramMap.get('pollId'));

    const votes: AddVoteRequest = {
      answers: Object.entries(this.selectedAnswers).map(
        ([questionId, answerId]) => ({
          questionId: Number(questionId),
          answerId: answerId,
        })
      ),
    };

    this.subscriptions.push(
      this.pollService.addVote(pollId, votes).subscribe({
        next: (response) => {
          this.isVoting = false;
          if (response.isSuccess) {
          } else {
            console.log('Error submitting vote', response.error);
          }
        },
        error: (error) => {
          this.isVoting = false;
          console.log('Error submitting vote', error);
        },
        complete: () => {
          this.voteSubmitted = true;
          this.loadResults();
        },
      })
    );
  }

  getTotalVotes(questionIndex: number): number {
    if (!this.results || !this.results[questionIndex]) return 0;
    return this.results[questionIndex].answers.reduce(
      (sum: number, answer: ResultAnswer) => sum + answer.numberOfVotes,
      0
    );
  }

  getAllAnswersWithVotes(
    questionIndex: number
  ): Array<{ answer: string; numberOfVotes: number; id?: number }> {
    if (!this.questions[questionIndex] || !this.results[questionIndex]) {
      return [];
    }

    const question = this.questions[questionIndex];
    const resultAnswers = this.results[questionIndex].answers;

    const voteMap = new Map<string, number>();
    resultAnswers.forEach((resultAnswer) => {
      voteMap.set(resultAnswer.answer, resultAnswer.numberOfVotes);
    });

    return question.answers.map((answer) => ({
      answer: answer.content,
      numberOfVotes: voteMap.get(answer.content) || 0,
      id: answer.id,
    }));
  }

  getVotePercentageForAnswer(
    answer: { answer: string; numberOfVotes: number },
    questionIndex: number
  ): number {
    const totalVotes = this.getTotalVotes(questionIndex);
    if (totalVotes === 0) return 0;
    return Math.round((answer.numberOfVotes / totalVotes) * 100);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach((sub) => sub.unsubscribe());
  }
}
