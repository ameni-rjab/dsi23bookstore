import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {

  /** Liste d'images (HTTPS recommandé) */
images: string[] = [

  'https://images.unsplash.com/photo-1532012197267-da84d127e765', // مكتبة قديمة كلاسيكية
 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d',
   'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0',
];



  /** Image actuelle */
  currentImage: string = this.images[0];

  /** Index pour changer les images */
  private index: number = 0;

  /** Référence à l'interval */
  private slideshowInterval: any;

  /** Durée entre les changements (milliseconds) */
  readonly intervalTime: number = 4000;

  ngOnInit(): void {
    this.startSlideShow();
  }

  ngOnDestroy(): void {
    this.stopSlideShow();
  }

  /** Commence le slideshow */
  private startSlideShow(): void {
    this.slideshowInterval = setInterval(() => {
      this.nextImage();
    }, this.intervalTime);
  }

  /** Stop */
  private stopSlideShow(): void {
    if (this.slideshowInterval) {
      clearInterval(this.slideshowInterval);
    }
  }

  /** Next */
  private nextImage(): void {
    this.index = (this.index + 1) % this.images.length;
    this.currentImage = this.images[this.index];
  }
}
