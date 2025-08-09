import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  FormArray,
  AbstractControl,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AddPollRequest } from '@features/polls/interfaces/add-poll-request';
import { AddQuestionRequest } from '@features/polls/interfaces/add-question-request';
import { Answer } from '@features/polls/interfaces/answer';
import { PollService } from '@features/polls/services/poll.service';
import { Subscription, forkJoin, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Component({
  selector: 'app-add-poll',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-poll.component.html',
  styleUrl: './add-poll.component.scss',
})
export class AddPollComponent implements OnDestroy {
  pollForm: FormGroup;
  questionForm: FormGroup;
  answerForm: FormGroup;
  fb = inject(FormBuilder);
  pollService = inject(PollService);
  router = inject(Router);

  subscription: Subscription[] = [];

  poll: AddPollRequest = {} as AddPollRequest;
  questions: AddQuestionRequest[] = [];
  currentAnswers: string[] = [];
  formSubmitted: boolean = false;
  isAddingQuestion: boolean = false;
  pollId: number | undefined;
  success: boolean = true;

  constructor() {
    this.pollForm = this.fb.group(
      {
        title: [
          '',
          [
            Validators.required,
            Validators.maxLength(100),
            Validators.minLength(3),
          ],
        ],
        summary: ['', [Validators.required]],
        startsAt: ['', [Validators.required]],
        endsAt: ['', [Validators.required]],
      },
      { validator: this.validateDate }
    );

    this.questionForm = this.fb.group({
      content: ['', [Validators.required, Validators.maxLength(500)]],
    });

    this.answerForm = this.fb.group({
      content: ['', [Validators.required, Validators.maxLength(100)]],
    });
  }

  validateDate(control: AbstractControl) {
    const startsAt = control.get('startsAt')?.value;
    const endsAt = control.get('endsAt')?.value;

    if (!startsAt || !endsAt) {
      return null;
    }

    const today = new Date().toISOString().split('T')[0];

    if (startsAt < today) {
      return { invalidStartDate: true };
    }

    if (startsAt > endsAt) {
      return { invalidDateRange: true };
    }

    return null;
  }

  addAnswer() {
    if (this.answerForm.valid) {
      const answerContent = this.answerForm.get('content')?.value;
      if (answerContent && !this.currentAnswers.includes(answerContent)) {
        this.currentAnswers.push(answerContent);
        this.answerForm.reset();
      }
    } else {
      this.answerForm.markAllAsTouched();
    }
  }

  removeAnswer(index: number) {
    this.currentAnswers.splice(index, 1);
  }

  addQuestion() {
    if (this.questionForm.valid && this.currentAnswers.length >= 2) {
      const questionContent = this.questionForm.get('content')?.value;
      const newQuestion: AddQuestionRequest = {
        content: questionContent,
        answers: [...this.currentAnswers],
      };

      this.questions.push(newQuestion);
      this.questionForm.reset();
      this.answerForm.reset();
      this.currentAnswers = [];
      this.isAddingQuestion = false;
    } else {
      this.questionForm.markAllAsTouched();
      if (this.currentAnswers.length < 2) {
        console.log('At least 2 answers are required');
      }
    }
  }

  removeQuestion(index: number) {
    this.questions.splice(index, 1);
  }

  startAddingQuestion() {
    this.isAddingQuestion = true;
    this.questionForm.reset();
    this.answerForm.reset();
    this.currentAnswers = [];
  }

  cancelAddingQuestion() {
    this.isAddingQuestion = false;
    this.questionForm.reset();
    this.answerForm.reset();
    this.currentAnswers = [];
  }

  onSubmit() {
    this.formSubmitted = true;

    if (this.pollForm.valid && this.questions.length > 0) {
      this.poll = this.pollForm.value;

      this.subscription.push(
        this.pollService.addPoll(this.poll).subscribe({
          next: (response) => {
            if (response.isSuccess) {
              this.pollId = response.value.id;
              this.addQuestions(response.value.id);
            } else {
              console.log('Error creating poll', response.error);
            }
          },
          error: (error) => {
            console.log('Error creating poll', error);
          },
        })
      );
    } else {
      this.pollForm.markAllAsTouched();
      if (this.questions.length === 0) {
        console.log('At least one question is required');
      }
    }
  }

  addQuestions(id: number) {
    if (this.questions.length === 0) {
      this.router.navigate(['poll-details', this.pollId]);
      return;
    }

    // Create an array of observables for all question additions
    const questionObservables = this.questions.map((question) =>
      this.pollService.addQuestion(id, question).pipe(
        map((response) => ({ success: true, response })),
        catchError((error) => {
          console.log('Error adding question', error);
          return of({ success: false, error });
        })
      )
    );

    // Use forkJoin to wait for all questions to be added
    this.subscription.push(
      forkJoin(questionObservables).subscribe({
        next: (results) => {
          const allSuccessful = results.every((result) => result.success);
          if (allSuccessful) {
            this.router.navigate(['poll-details', this.pollId]);
          } else {
            console.error('Some questions failed to be added');
          }
        },
        error: (error) => {
          console.error('Error adding questions', error);
        },
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.forEach((subscription) => subscription.unsubscribe());
  }
}
