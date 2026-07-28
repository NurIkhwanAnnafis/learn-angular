import { Directive, ElementRef, HostListener, Renderer2, input } from '@angular/core';

/**
 * Custom attribute directive. Uses Renderer2 instead of touching
 * `nativeElement.style` directly, which keeps the directive safe to run
 * outside a browser (e.g. server-side rendering).
 */
@Directive({
  selector: '[appHighlight]',
})
export class HighlightDirective {
  readonly appHighlight = input<string>('#fff3b0');

  constructor(private el: ElementRef<HTMLElement>, private renderer: Renderer2) {}

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.renderer.setStyle(this.el.nativeElement, 'background-color', this.appHighlight());
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.renderer.removeStyle(this.el.nativeElement, 'background-color');
  }
}
