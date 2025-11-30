import { Component } from '@angular/core';
import {
  trigger,
  state,
  style,
  animate,
  transition
} from '@angular/animations';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  animations: [

    trigger('buttonAnim', [

      // الحالة العادية
      state('normal', style({
        transform: 'scale(1)',
        boxShadow: '0px 0px 0px transparent'
      })),

      // Hover
      state('hover', style({
        transform: 'scale(1.08)',
        boxShadow: '0px 0px 10px rgba(255,255,255,0.25)'
      })),

      // Click
      state('clicked', style({
        transform: 'scale(0.92)',
        boxShadow: '0px 0px 15px rgba(255,255,255,0.5)'
      })),

      // transitions
      transition('normal <=> hover', [
        animate('180ms ease')
      ]),

      transition('hover => clicked', [
        animate('120ms ease-in')
      ]),

      transition('clicked => normal', [
        animate('150ms ease-out')
      ])
    ])

  ]
})
export class NavbarComponent {

  buttonState: string = 'normal';

  onMouseEnter() {
    this.buttonState = 'hover';
  }

  onMouseLeave() {
    this.buttonState = 'normal';
  }

  animateButton() {
    this.buttonState = 'clicked';
    setTimeout(() => {
      this.buttonState = 'normal';
    }, 200);
  }

}
