import { Directive, ElementRef, NgZone, OnDestroy, OnInit, inject } from '@angular/core';
import { motionAllowed } from './motion';

const MAX_DEG = 7;

/** Tilts an element in 3D toward the mouse pointer. Mouse/trackpad only. */
@Directive({ selector: '[appTilt]', host: { class: 'tilt' } })
export class TiltDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);

  private readonly move = (e: PointerEvent) => {
    const node = this.el.nativeElement as HTMLElement;
    const r = node.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    node.style.transform = `perspective(900px) rotateX(${-y * MAX_DEG}deg) rotateY(${x * MAX_DEG}deg) scale(1.02)`;
  };

  private readonly leave = () => {
    (this.el.nativeElement as HTMLElement).style.transform = '';
  };

  ngOnInit(): void {
    if (!motionAllowed() || !window.matchMedia('(pointer: fine)').matches) return;
    const node = this.el.nativeElement as HTMLElement;
    this.zone.runOutsideAngular(() => {
      node.addEventListener('pointermove', this.move);
      node.addEventListener('pointerleave', this.leave);
    });
  }

  ngOnDestroy(): void {
    const node = this.el.nativeElement as HTMLElement;
    node.removeEventListener('pointermove', this.move);
    node.removeEventListener('pointerleave', this.leave);
  }
}
