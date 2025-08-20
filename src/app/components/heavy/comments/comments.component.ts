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

    // Generate 500 comments with nested replies to simulate heavy data
    for (let i = 0; i < 500; i++) {
      const comment: Comment = {
        id: i + 1,
        author: authors[Math.floor(Math.random() * authors.length)],
        content: sampleTexts[Math.floor(Math.random() * sampleTexts.length)] + ` Comment #${i + 1}`,
        timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random date within last 30 days
        likes: Math.floor(Math.random() * 50),
        replies: []
      };

      // Add some replies to make it more realistic and heavy
      if (Math.random() > 0.7) { // 30% chance of having replies
        const replyCount = Math.floor(Math.random() * 5) + 1;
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

    // Perform heavy sorting and processing
    this.performHeavyProcessing();
  }

  private performHeavyProcessing() {
    // Sort comments by likes (CPU intensive for large datasets)
    this.comments.sort((a, b) => b.likes - a.likes);

    // Perform some heavy text processing
    this.comments.forEach(comment => {
      comment.content = this.processText(comment.content);
      comment.replies.forEach(reply => {
        reply.content = this.processText(reply.content);
      });
    });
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
}
