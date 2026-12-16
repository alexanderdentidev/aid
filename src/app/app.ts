import { Component, signal } from '@angular/core';
import { AutoplayVisibleDirective } from './autoplay-visible.directive';
import { BUSINESS, FLOW, HERO, NAV, PROBLEM, ROADMAP, SHOWCASE } from './content';
import { RevealDirective } from './reveal.directive';

const VOTE_KEY = 'aid-portfolio-vote';

@Component({
  selector: 'app-root',
  imports: [RevealDirective, AutoplayVisibleDirective],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly nav = NAV;
  protected readonly hero = HERO;
  protected readonly problem = PROBLEM;
  protected readonly flow = FLOW;
  protected readonly showcase = SHOWCASE;
  protected readonly business = BUSINESS;
  protected readonly roadmap = ROADMAP;
  protected readonly year = new Date().getFullYear();

  protected readonly menuOpen = signal(false);
  protected readonly vote = signal<number | null>(this.readVote());

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected choose(index: number): void {
    this.vote.set(index);
    try {
      localStorage.setItem(VOTE_KEY, String(index));
    } catch {
      /* storage unavailable: keep the choice in memory only */
    }
  }

  private readVote(): number | null {
    try {
      const raw = localStorage.getItem(VOTE_KEY);
      return raw === null ? null : Number(raw);
    } catch {
      return null;
    }
  }
}
