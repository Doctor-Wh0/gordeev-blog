import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { GenerativeCurveCanvas } from './generative';

@Component({
  selector: 'app-thoughts',
  standalone: true,
  template: `
    <div class="thoughts-page">
      <div #host class="curve-host"></div>
      <div class="content">
        <h1 class="headers">{{ t().title }}</h1>
      </div>
      <p class="hint" [class.hidden]="hintHidden()">{{ t().hint }}</p>
    </div>
  `,
  styles: `
    .thoughts-page {
      position: relative;
      min-height: 100vh;
      background: rgb(4, 6, 12);
    }

    .curve-host {
      position: fixed;
      inset: 0;
      z-index: 0;
      overflow: hidden;
    }

    .content {
      position: relative;
      z-index: 1;
      pointer-events: none;
      padding-top: 20vh;
      text-align: center;
    }

    .content h1 {
      color: rgb(226, 226, 226);
    }

    .hint {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 3vh;
      z-index: 1;
      text-align: center;
      color: rgba(226, 226, 226, 0.55);
      font-size: 13px;
      letter-spacing: 1px;
      pointer-events: none;
      transition: opacity 1s ease;
    }

    .hint.hidden {
      opacity: 0;
    }
  `,
})
export class ThoughtsComponent implements AfterViewInit, OnDestroy {
  private readonly lang = inject(LanguageService);

  readonly t = this.lang.thoughts;
  readonly hintHidden = signal(false);

  @ViewChild('host') private hostRef!: ElementRef<HTMLDivElement>;

  private gen?: GenerativeCurveCanvas;

  ngAfterViewInit(): void {
    const host = this.hostRef.nativeElement;
    this.gen = new GenerativeCurveCanvas(host, {
      onInteraction: () => this.hintHidden.set(true),
    });
    this.gen.start();
  }

  ngOnDestroy(): void {
    this.gen?.destroy();
    this.gen = undefined;
  }
}
