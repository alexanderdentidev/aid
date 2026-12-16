import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

/**
 * Plays a muted, looping <video> only while it is on screen and pauses it
 * when it scrolls away. Users who prefer reduced motion get the poster and
 * native controls instead of autoplay.
 */
@Directive({ selector: 'video[appAutoplayVisible]' })
export class AutoplayVisibleDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLVideoElement>);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const video = this.el.nativeElement as HTMLVideoElement;
    video.muted = true; // required for autoplay in every browser

    const reducedMotion =
      typeof matchMedia !== 'undefined' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      video.controls = true;
      return;
    }

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => (video.controls = true));
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    this.observer.observe(video);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
