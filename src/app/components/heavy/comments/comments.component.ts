import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Comment {
  id: number;
  author: string;
  content: string;
  timestamp: Date;
  likes: number;
  replies: Comment[];
}

@Component({
  selector: 'app-comments',
  imports: [CommonModule],
  templateUrl: './comments.component.html',
  styleUrl: './comments.component.css'
})
export class CommentsComponent implements OnInit {
  comments: Comment[] = [];

  ngOnInit() {
    console.log('💬 CommentsComponent: Starting heavy initialization...');

    // Generate heavy comment processing
    this.generateHeavyComments();

    console.log(`💬 CommentsComponent: Loaded with ${this.comments.length} comments`);
  }

  private generateHeavyComments() {
    const authors = ['Alice Johnson', 'Bob Smith', 'Carol Davis', 'David Wilson', 'Eva Brown', 'Frank Miller'];
    const sampleTexts = [
      'This is a really interesting post! Thanks for sharing.',
      'I completely agree with your perspective on this topic.',
      'Great insights! This really helped me understand the concept better.',
      'I have a different opinion on this matter. Let me explain...',
      'Excellent work! Looking forward to more content like this.',
      'This reminds me of a similar experience I had last year.'
    ];

    // Generate 2000 comments with nested replies to simulate very heavy data
    for (let i = 0; i < 2000; i++) {
      const comment: Comment = {
        id: i + 1,
        author: authors[Math.floor(Math.random() * authors.length)],
        content: sampleTexts[Math.floor(Math.random() * sampleTexts.length)] + ` Comment #${i + 1}`,
        timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random date within last 30 days
        likes: Math.floor(Math.random() * 50),
        replies: []
      };

      // Add many replies to make it very heavy
      if (Math.random() > 0.3) { // 70% chance of having replies
        const replyCount = Math.floor(Math.random() * 20) + 5;
        for (let j = 0; j < replyCount; j++) {
          comment.replies.push({
            id: i * 1000 + j,
            author: authors[Math.floor(Math.random() * authors.length)],
            content: `Reply to comment #${i + 1}: ${sampleTexts[Math.floor(Math.random() * sampleTexts.length)]}`,
            timestamp: new Date(comment.timestamp.getTime() + Math.random() * 24 * 60 * 60 * 1000),
            likes: Math.floor(Math.random() * 10),
            replies: []
          });
        }
      }

      this.comments.push(comment);
    }

    // Perform multiple heavy processing operations
    this.performHeavyProcessing();
    this.performSentimentAnalysis();
    this.generateEngagementMetrics();
    this.createCommentAnalytics();
  }

  private performHeavyProcessing() {
    // Sort comments by likes (CPU intensive for large datasets)
    this.comments.sort((a, b) => b.likes - a.likes);

    // Perform heavy text processing on all comments and replies
    this.comments.forEach(comment => {
      comment.content = this.processText(comment.content);
      comment.replies.forEach(reply => {
        reply.content = this.processText(reply.content);
      });
    });

    // Perform complex sorting algorithms
    this.performAdvancedSorting();

    // Generate comment threads and hierarchies
    this.buildCommentHierarchies();
  }

  private performAdvancedSorting() {
    // Multiple sorting algorithms for performance testing
    const sortedByDate = [...this.comments].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    const sortedByAuthor = [...this.comments].sort((a, b) => a.author.localeCompare(b.author));
    const sortedByLength = [...this.comments].sort((a, b) => b.content.length - a.content.length);
    const sortedByReplies = [...this.comments].sort((a, b) => b.replies.length - a.replies.length);

    // Merge sort implementation for large datasets
    this.mergeSort([...this.comments], 0, this.comments.length - 1);

    // Quick sort implementation
    this.quickSort([...this.comments], 0, this.comments.length - 1);

    console.log('Advanced sorting completed on', this.comments.length, 'comments');
  }

  private mergeSort(arr: Comment[], left: number, right: number): void {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);
      this.mergeSort(arr, left, mid);
      this.mergeSort(arr, mid + 1, right);
      this.merge(arr, left, mid, right);
    }
  }

  private merge(arr: Comment[], left: number, mid: number, right: number): void {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);

    let i = 0, j = 0, k = left;

    while (i < leftArr.length && j < rightArr.length) {
      if (leftArr[i].likes >= rightArr[j].likes) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }
      k++;
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      i++;
      k++;
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      j++;
      k++;
    }
  }

  private quickSort(arr: Comment[], low: number, high: number): void {
    if (low < high) {
      const pi = this.partition(arr, low, high);
      this.quickSort(arr, low, pi - 1);
      this.quickSort(arr, pi + 1, high);
    }
  }

  private partition(arr: Comment[], low: number, high: number): number {
    const pivot = arr[high].likes;
    let i = low - 1;

    for (let j = low; j < high; j++) {
      if (arr[j].likes >= pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
  }

  private buildCommentHierarchies() {
    // Build complex comment thread structures
    const hierarchies = new Map<number, Comment[]>();
    const threadMetrics = new Map<number, {depth: number, breadth: number, engagement: number}>();

    this.comments.forEach(comment => {
      const threadId = Math.floor(comment.id / 10);
      if (!hierarchies.has(threadId)) {
        hierarchies.set(threadId, []);
      }
      hierarchies.get(threadId)!.push(comment);

      // Calculate thread metrics
      const depth = this.calculateThreadDepth(comment);
      const breadth = comment.replies.length;
      const engagement = comment.likes + comment.replies.reduce((sum, reply) => sum + reply.likes, 0);

      threadMetrics.set(comment.id, {depth, breadth, engagement});
    });

    console.log('Comment hierarchies built:', hierarchies.size, 'threads');
  }

  private calculateThreadDepth(comment: Comment): number {
    if (comment.replies.length === 0) return 1;
    return 1 + Math.max(...comment.replies.map(reply => this.calculateReplyDepth(reply)));
  }

  private calculateReplyDepth(reply: Comment): number {
    if (!reply.replies || reply.replies.length === 0) return 1;
    return 1 + Math.max(...reply.replies.map((r: Comment) => this.calculateReplyDepth(r)));
  }

  private processText(text: string): string {
    // Simulate heavy text processing
    return text.split(' ').map(word => {
      // Simulate some processing on each word
      return word.length > 5 ? word.charAt(0).toUpperCase() + word.slice(1) : word;
    }).join(' ');
  }

  getTotalComments(): number {
    return this.comments.reduce((total, comment) => total + 1 + comment.replies.length, 0);
  }

  getTopComments(): Comment[] {
    return this.comments.slice(0, 10); // Show only top 10 for display
  }

  private performSentimentAnalysis() {
    // Simulate advanced sentiment analysis
    const sentimentScores = new Map<number, {positive: number, negative: number, neutral: number}>();

    this.comments.forEach(comment => {
      const sentiment = this.analyzeSentiment(comment.content);
      sentimentScores.set(comment.id, sentiment);

      comment.replies.forEach(reply => {
        const replySentiment = this.analyzeSentiment(reply.content);
        sentimentScores.set(reply.id, replySentiment);
      });
    });

    console.log('Sentiment analysis completed for', sentimentScores.size, 'items');
  }

  private analyzeSentiment(text: string): {positive: number, negative: number, neutral: number} {
    const words = text.toLowerCase().split(' ');
    let positive = 0, negative = 0, neutral = 0;

    const positiveWords = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'awesome', 'brilliant'];
    const negativeWords = ['bad', 'terrible', 'awful', 'horrible', 'disappointing', 'frustrating', 'annoying'];

    words.forEach(word => {
      if (positiveWords.includes(word)) positive++;
      else if (negativeWords.includes(word)) negative++;
      else neutral++;
    });

    const total = positive + negative + neutral;
    return {
      positive: total > 0 ? positive / total : 0,
      negative: total > 0 ? negative / total : 0,
      neutral: total > 0 ? neutral / total : 0
    };
  }

  private generateEngagementMetrics() {
    const metrics = {
      totalEngagement: 0,
      engagementByHour: new Map<number, number>(),
      topEngagers: new Map<string, number>()
    };

    this.comments.forEach(comment => {
      const engagement = comment.likes + comment.replies.length;
      metrics.totalEngagement += engagement;

      const hour = comment.timestamp.getHours();
      metrics.engagementByHour.set(hour, (metrics.engagementByHour.get(hour) || 0) + engagement);
      metrics.topEngagers.set(comment.author, (metrics.topEngagers.get(comment.author) || 0) + engagement);
    });

    console.log('Engagement metrics generated:', metrics.totalEngagement);
  }

  private createCommentAnalytics() {
    const analytics = {
      wordFrequency: new Map<string, number>(),
      authorStats: new Map<string, {comments: number, totalLikes: number}>()
    };

    this.comments.forEach(comment => {
      const words = comment.content.toLowerCase().split(' ');
      words.forEach(word => {
        const cleanWord = word.replace(/[^\w]/g, '');
        if (cleanWord.length > 3) {
          analytics.wordFrequency.set(cleanWord, (analytics.wordFrequency.get(cleanWord) || 0) + 1);
        }
      });

      if (!analytics.authorStats.has(comment.author)) {
        analytics.authorStats.set(comment.author, {comments: 0, totalLikes: 0});
      }
      const authorStat = analytics.authorStats.get(comment.author)!;
      authorStat.comments++;
      authorStat.totalLikes += comment.likes;
    });

    console.log('Comment analytics created:', analytics.wordFrequency.size, 'unique words');
  }
}
