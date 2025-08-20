import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface AdData {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  clickUrl: string;
  impressions: number;
  ctr: number;
}

@Component({
  selector: 'app-ads-widget',
  imports: [CommonModule],
  templateUrl: './ads-widget.component.html',
  styleUrl: './ads-widget.component.css'
})
export class AdsWidgetComponent implements OnInit {
  ads: AdData[] = [];
  totalImpressions = 0;

  ngOnInit() {
    console.log('📢 AdsWidgetComponent: Starting heavy initialization...');

    // Generate heavy ad processing and targeting
    this.generateHeavyAdData();

    console.log(`📢 AdsWidgetComponent: Loaded with ${this.ads.length} ads`);
  }

  private generateHeavyAdData() {
    const adTitles = [
      'Amazing Product Deal!',
      'Limited Time Offer',
      'Best Service in Town',
      'Revolutionary Technology',
      'Exclusive Premium Access',
      'Transform Your Life Today'
    ];

    const adDescriptions = [
      'Get 50% off on our premium products. Limited time only!',
      'Join thousands of satisfied customers worldwide.',
      'Experience the difference with our award-winning service.',
      'Cutting-edge technology that changes everything.',
      'Unlock exclusive features with our premium membership.',
      'Start your journey to success today with our proven system.'
    ];

    // Generate 3000 ads to simulate very heavy ad processing
    for (let i = 0; i < 3000; i++) {
      const impressions = Math.floor(Math.random() * 10000) + 1000;
      this.totalImpressions += impressions;

      this.ads.push({
        id: i + 1,
        title: adTitles[Math.floor(Math.random() * adTitles.length)],
        description: adDescriptions[Math.floor(Math.random() * adDescriptions.length)],
        imageUrl: `https://picsum.photos/300/200?random=${i}`,
        clickUrl: `https://example.com/ad/${i + 1}`,
        impressions: impressions,
        ctr: Math.random() * 5 + 0.5 // CTR between 0.5% and 5.5%
      });
    }

    // Perform multiple heavy ad processing operations
    this.performAdTargeting();
    this.performBidOptimization();
    this.generateAudienceInsights();
    this.createPerformanceModels();
  }

  private performAdTargeting() {
    // Simulate complex ad targeting algorithms
    this.ads.forEach(ad => {
      // Simulate targeting score calculation
      let targetingScore = 0;
      for (let i = 0; i < 1000; i++) {
        targetingScore += Math.random() * ad.ctr * Math.log(ad.impressions);
      }

      // Sort ads by targeting score (CPU intensive)
      ad.impressions = Math.floor(targetingScore / 1000);
    });

    // Sort ads by performance
    this.ads.sort((a, b) => (b.impressions * b.ctr) - (a.impressions * a.ctr));
  }

  getTopAds(): AdData[] {
    return this.ads.slice(0, 6); // Show top 6 performing ads
  }

  getAverageCtR(): number {
    const totalCtr = this.ads.reduce((sum, ad) => sum + ad.ctr, 0);
    return totalCtr / this.ads.length;
  }

  onAdClick(ad: AdData) {
    console.log(`Ad clicked: ${ad.title}`);
    // Simulate ad click tracking
  }

  private performBidOptimization() {
    // Simulate advanced bid optimization
    this.ads.forEach(ad => {
      for (let i = 0; i < 2000; i++) {
        const bidScore = Math.random() * ad.ctr * Math.log(ad.impressions + 1);
        ad.impressions = Math.floor(ad.impressions * (1 + bidScore / 10000));
      }
    });
    console.log('Bid optimization completed for', this.ads.length, 'ads');
  }

  private generateAudienceInsights() {
    // Generate audience insights
    const insights = new Map<number, {segments: string[], score: number}>();

    this.ads.forEach(ad => {
      const segments = ['Tech', 'Fashion', 'Sports', 'Travel', 'Food'];
      const adSegments = segments.slice(0, Math.floor(Math.random() * 3) + 1);
      const score = Math.random() * 100;

      insights.set(ad.id, {segments: adSegments, score});
    });

    console.log('Audience insights generated for', insights.size, 'ads');
  }

  private createPerformanceModels() {
    // Create performance prediction models
    const models = new Array<{adId: number, prediction: number, confidence: number}>();

    this.ads.forEach(ad => {
      for (let i = 0; i < 100; i++) {
        const prediction = ad.impressions * (Math.random() * 0.4 + 0.8);
        const confidence = Math.random() * 100;
        models.push({adId: ad.id, prediction, confidence});
      }
    });

    console.log('Performance models created:', models.length, 'predictions');
  }
}
