import { Component, HostListener, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { articles } from '../data';
import { CarouselComponent } from '../carousel/carousel.component';
import { YouTubePlayerModule } from '@angular/youtube-player';

@Component({
  selector: 'app-our-news-detail',
  imports: [CarouselComponent, YouTubePlayerModule],
  templateUrl: './our-news-detail.component.html',
  styleUrl: './our-news-detail.component.scss',
})
export class OurNewsDetailComponent {
  route: ActivatedRoute = inject(ActivatedRoute);
  newsId = 0;
  article: any = {};
  apiLoaded = false;
  videoId = '2w7IyIu1uMk';

  windowWidth: number = window.innerWidth;

  constructor() {}

  ngOnInit(): void {
    this.newsId = Number(this.route.snapshot.paramMap.get('id'));
    this.article = articles.find((article) => article.id === this.newsId);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (!this.apiLoaded) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(tag);
      this.apiLoaded = true;
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.windowWidth = window.innerWidth;
  }
}
