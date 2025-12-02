import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { Router } from '@angular/router';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';



@Component({
  selector: 'app-body',
  standalone: true,
  imports: [NgFor , Footer , Header],
  templateUrl: './body.html',
  styleUrls: ['./body.css']
})
export class Body {
   constructor(private router: Router) {}

  //names = [1, 2, 3, 4, 5 , 6 , 7, 8];
  gamesImage = [
     {img : 'carram.webp'},
     {img : 'ludokingImage.jpg'},
     {img : 'memoryGamedark.jpg' , component:'memory'},
     {img : 'tic-tac-toe-3.avif' , component:'tictactoe'},
     {img : 'pubg.webp'},
     {img : 'chess.jpg'},
     {img : 'cricket.webp'},
     {img : 'hockey.jpg'},
     
  ]


  openGame(i: number) {
  const compName = this.gamesImage[i].component;
  this.router.navigate(['game', compName]);
  
  
}


}
