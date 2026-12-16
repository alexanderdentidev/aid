import {
  Directive,
  ElementRef,
  OnDestroy,
  OnInit,
  inject,
  input,
  numberAttribute,
} from '@angular/core';
import { motionAllowed } from './motion';

export type RevealVariant = '' | 'up' | 'left' | 'right' | 'zoom' | 'wipe' | 'split' | 'line';

/**
 * Animates an element in the first time it scrolls into view.
 * `appReveal="left"` picks the entrance style; `revealDelay` staggers siblings.
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective implements OnInit, OnDestroy {
  readonly variant = input<RevealVariant>('', { alias: 'appReveal' });
  readonly delay = input(0, { alias: 'revealDelay', transform: numberAttribute });

  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const node = this.el.nativeElement as HTMLElement;
    node.classList.add('reveal', `reveal-${this.variant() || 'up'}`);
    if (this.delay()) node.style.setProperty('--reveal-delay', `${this.delay()}ms`);

    if (!motionAllowed() || typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          node.classList.add('is-visible');
          this.observer?.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
