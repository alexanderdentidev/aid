import {
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { AutoplayVisibleDirective } from './autoplay-visible.directive';
import { BUSINESS, FLOW, HERO, NAV, PROBLEM, ROADMAP, SHOWCASE } from './content';
import { CountUpDirective } from './count-up.directive';
import { ParallaxDirective } from './parallax.directive';
import { RevealDirective } from './reveal.directive';
import { TiltDirective } from './tilt.directive';

const VOTE_KEY = 'aid-portfolio-vote';

@Component({
  selector: 'app-root',
  imports: [
    RevealDirective,
    AutoplayVisibleDirective,
    ParallaxDirective,
    TiltDirective,
    CountUpDirective,
  ],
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
  protected readonly marquee = ['Immaginare', 'Arredare', 'Scegliere', 'Acquistare'];

  protected readonly menuOpen = signal(false);
  protected readonly vote = signal<number | null>(this.readVote());
  protected readonly activeSection = signal<string>('');
  protected readonly scrolled = signal(false);

  private readonly progressBar = viewChild<ElementRef<HTMLElement>>('progress');
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      this.trackScroll();
      this.trackActiveSection();
    });
  }

  /** Splits a heading into words so each can slide up on its own. */
  protected words(text: string): string[] {
    return text.split(' ');
  }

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

  /** Drives the reading-progress bar and the compact header state. */
  private trackScroll(): void {
    const bar = this.progressBar()?.nativeElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      if (bar) bar.style.transform = `scaleX(${ratio})`;
      const isScrolled = window.scrollY > 40;
      if (isScrolled !== this.scrolled()) this.zone.run(() => this.scrolled.set(isScrolled));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    this.zone.runOutsideAngular(() =>
      window.addEventListener('scroll', onScroll, { passive: true }),
    );
    update();
    this.destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
  }

  /** Highlights the menu link of the section currently in view. */
  private trackActiveSection(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.zone.run(() => this.activeSection.set(entry.target.id));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const item of this.nav) {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    }
    this.destroyRef.onDestroy(() => observer.disconnect());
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
