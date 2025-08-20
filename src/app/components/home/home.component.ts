import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LargeChartComponent } from '../heavy/large-chart/large-chart.component';
import { CommentsComponent } from '../heavy/comments/comments.component';
import { AdsWidgetComponent } from '../heavy/ads-widget/ads-widget.component';
import { DataTableComponent } from '../heavy/data-table/data-table.component';
import { ViewportCommentsComponent } from '../heavy/viewport-comments/viewport-comments.component';

@Component({
  selector: 'app-home',
  imports: [CommonModule, LargeChartComponent, CommentsComponent, AdsWidgetComponent, DataTableComponent, ViewportCommentsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  @ViewChild('viewportTarget', { static: false }) viewportTarget!: ElementRef;
  @ViewChild('interactionButton', { static: false }) interactionButton!: ElementRef;
  @ViewChild('hoverTarget', { static: false }) hoverTarget!: ElementRef;

  // State for conditional trigger
  showConditionalContent = false;

  // State for tracking which demos are active
  activeDemos = {
    idle: false,
    viewport: false,
    interaction: false,
    hover: false,
    immediate: false,
    timer: false,
    conditional: false
  };

  toggleDemo(demoType: keyof typeof this.activeDemos) {
    this.activeDemos[demoType] = !this.activeDemos[demoType];
  }

  toggleConditionalContent() {
    this.showConditionalContent = !this.showConditionalContent;
  }

  scrollToViewport() {
    if (this.viewportTarget) {
      this.viewportTarget.nativeElement.scrollIntoView({ behavior: 'smooth' });
    }
  }

  onInteractionTrigger() {
    console.log('Interaction trigger activated');
  }

  onInputFocus() {
    console.log('Input focus trigger activated');
  }

  onHoverTrigger() {
    console.log('Hover trigger activated');
  }

  getTriggerDescription(triggerType: string): string {
    const descriptions = {
      idle: 'Loads when the browser is idle (default behavior). Best for non-critical content.',
      immediate: 'Loads immediately when the defer block is rendered. Useful for testing.',
      timer: 'Loads after a specified time delay. Good for progressive content loading.',
      interaction: 'Loads when user interacts with specified elements. Great for user-driven content.',
      hover: 'Loads when user hovers over specified elements. Perfect for tooltips and previews.',
      viewport: 'Loads when the target element enters the viewport. Perfect for individual rows or below-the-fold content.',
      conditional: 'Loads when a boolean condition becomes true. Useful for dynamic content loading.'
    };
    return descriptions[triggerType as keyof typeof descriptions] || '';
  }
}
