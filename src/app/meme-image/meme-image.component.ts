import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-meme-image',
  templateUrl: './meme-image.component.html',
  styleUrls: ['./meme-image.component.css']
})
export class MemeImageComponent {
  @Input() src!: string;

  showActions = false;
  private hideActionsTimer: number | undefined;

  toggleActions() {
    if (this.showActions) {
      this.clearHideTimer();
      this.showActions = false;
      return;
    }

    this.showActions = true;
    this.clearHideTimer();
    this.hideActionsTimer = window.setTimeout(() => {
      this.showActions = false;
    }, 3000);
  }

  saveImage() {
    if (this.isIos()) {
      window.open(this.src, '_blank');
    } else {
      const link = document.createElement('a');
      link.href = this.src;
      link.download = 'meme.jpg'; // you can make this dynamic
      link.target = '_blank'; // fallback for some browsers
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    this.clearHideTimer();
    this.hideActionsTimer = window.setTimeout(() => {
      this.showActions = false;
    }, 3000);
  }

  private isIos(): boolean {
    const ua = window.navigator.userAgent;
    return /iPad|iPhone|iPod/.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  private clearHideTimer() {
    if (this.hideActionsTimer) {
      window.clearTimeout(this.hideActionsTimer);
      this.hideActionsTimer = undefined;
    }
  }
}