import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Comment {
  id: number;
  author: string;
  content: string;
  timestamp: Date;
  likes: number;
}

@Component({
  selector: 'app-viewport-comments',
  imports: [CommonModule],
  templateUrl: './viewport-comments.component.html',
  styleUrl: './viewport-comments.component.css'
})
export class ViewportCommentsComponent implements OnInit {
  comments: Comment[] = [];

  ngOnInit() {
    console.log('💬 ViewportCommentsComponent: Generating comment data...');
    this.generateComments();
    console.log(`💬 ViewportCommentsComponent: Generated ${this.comments.length} comments for viewport loading`);
  }

  private generateComments() {
    const authors = ['Alice Johnson', 'Bob Smith', 'Carol Davis', 'David Wilson', 'Eva Brown', 'Frank Miller', 'Grace Lee', 'Henry Chen', 'Ivy Rodriguez', 'Jack Thompson'];
    const sampleTexts = [
      'This is a really interesting post! Thanks for sharing your insights.',
      'I completely agree with your perspective on this topic. Well said!',
      'Great insights! This really helped me understand the concept better.',
      'I have a different opinion on this matter. Let me explain my viewpoint...',
      'Excellent work! Looking forward to more content like this in the future.',
      'This reminds me of a similar experience I had last year. Very relatable!',
      'Could you elaborate more on this point? I\'d love to learn more.',
      'Thanks for the detailed explanation. This clears up my confusion.',
      'I\'ve been struggling with this concept, and your post really helps.',
      'Bookmarking this for future reference. Such valuable information!'
    ];

    // Generate 20 comments for viewport demonstration
    for (let i = 0; i < 20; i++) {
      const comment: Comment = {
        id: i + 1,
        author: authors[Math.floor(Math.random() * authors.length)],
        content: sampleTexts[Math.floor(Math.random() * sampleTexts.length)],
        timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random date within last 30 days
        likes: Math.floor(Math.random() * 100)
      };

      this.comments.push(comment);
    }

    // Sort by likes for better display
    this.comments.sort((a, b) => b.likes - a.likes);
  }
}
