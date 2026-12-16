import {
  Directive,
  ElementRef,
  NgZone,
  OnDestroy,
  OnInit,
  booleanAttribute,
  inject,
  input,
  numberAttribute,
} from '@angular/core';
import { clamp, motionAllowed } from './motion';

/**
 * Moves an element as the page scrolls.
 * `appParallax="0.2"` sets the speed (negative values move the other way),
 * `parallaxAxis="x"` slides horizontally, `parallaxFade` fades the element
 * out as it leaves the top of the screen.
 */
@Directive({ selector: '[appParallax]' })
export class ParallaxDirective implements OnInit, OnDestroy {
  readonly speed = input(0.15, { alias: 'appParallax', transform: numberAttribute });
  readonly axis = input<'x' | 'y'>('y', { alias: 'parallaxAxis' });
  readonly fade = input(false, { alias: 'parallaxFade', transform: booleanAttribute });

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private frame = 0;
  private readonly onScroll = () => {
    if (!this.frame) this.frame = requestAnimationFrame(() => this.update());
  };

  ngOnInit(): void {
    if (!motionAllowed()) return;
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onScroll, { passive: true });
    });
    this.update();
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    cancelAnimationFrame(this.frame);
  }

  private update(): void {
    this.frame = 0;
    const node = this.el.nativeElement as HTMLElement;
    const rect = node.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.bottom < -vh || rect.top > vh * 2) return; // far off-screen: skip work

    // Distance of the element's centre from the viewport centre.
    const offset = rect.top + rect.height / 2 - vh / 2;
    const shift = -offset * this.speed();
    node.style.transform =
      this.axis() === 'x' ? `translate3d(${shift}px, 0, 0)` : `translate3d(0, ${shift}px, 0)`;

    if (this.fade()) {
      node.style.opacity = String(clamp(1 - window.scrollY / (vh * 0.75), 0, 1));
    }
  }
}
