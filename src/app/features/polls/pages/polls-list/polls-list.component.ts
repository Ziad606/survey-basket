import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { GetPollResponse } from '@features/polls/interfaces/get-poll-response';
import { PollService } from '@features/polls/services/poll.service';
import { Subscription, takeUntil } from 'rxjs';

@Component({
  selector: 'app-polls-list',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './polls-list.component.html',
  styleUrl: './polls-list.component.scss',
})
export class PollsListComponent implements OnInit, OnDestroy {
  polls: GetPollResponse[] | undefined = undefined;
  private subscription: Subscription = Subscription.EMPTY;
  router = inject(Router);
  today = new Date();

  constructor(private pollService: PollService) {}

  ngOnInit(): void {
    this.subscription = this.pollService
      .getPolls()
      .pipe()
      .subscribe({
        next: (response) => {
          if (response.isSuccess) {
            this.polls = response.value;
            console.log(this.polls);
          } else {
            console.log('Error fetching polls', response.error);
          }
        },
        error: (error) => {
          console.log(error);
        },
      });
  }

  goToPoll(pollId: number) {
    this.router.navigate(['poll-details', pollId]);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
