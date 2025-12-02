import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-memory-game',
  imports: [Footer, Header, CommonModule],
  templateUrl: './memory-game.html',
  styleUrl: './memory-game.css',
})
export class MemoryGame {

  player1 = '';
  player2 = '';
  gameStarted = false;
  isLoading = true;

  currentPlayer = 1;
  score1 = 0;
  score2 = 0;

  cards: any[] = [];
  flippedCards: any[] = [];

  // ICON LIST
  iconList: string[] = [
    'fas fa-star', 'fas fa-heart', 'fas fa-car',
    'fas fa-bell', 'fas fa-gift', 'fas fa-music',
    'fas fa-ghost', 'fas fa-fish', 'fas fa-tree',
    'fas fa-fire', 'fas fa-sun', 'fas fa-moon',
  ];

  constructor(private route: ActivatedRoute) {
    setTimeout(() => {
      this.isLoading = false;
    }, 3000);
  }

  InputHandler1(event: any) {
    this.player1 = event.target.value;
  }

  InputHandler2(event: any) {
    this.player2 = event.target.value;
  }

  StartGame() {
    if (this.player1.trim() === '' || this.player2.trim() === '') {
      alert("Please enter both player names!");
      return;
    }

    this.generateCards();
    this.gameStarted = true;
  }

  // -----------------------
  // MEMORY GAME LOGIC BELOW
  // -----------------------

  generateCards() {

  // 4x5 => 20 cards => 10 pairs
  let icons = this.iconList.slice(0, 10); // First 10 icons only
  icons = [...icons, ...icons]; // Create 10 pairs = 20 cards

  // Shuffle
  icons = this.shuffleArray(icons);

  // Create card objects
  this.cards = icons.map((icon, index) => ({
    id: index,
    icon: icon,
    flipped: false,
    matched: false
  }));
}


  shuffleArray(array: any[]) {
    return array.sort(() => Math.random() - 0.5);
  }

  flipCard(card: any) {
    if (card.flipped || card.matched || this.flippedCards.length === 2) return;

    card.flipped = true;
    this.flippedCards.push(card);

    if (this.flippedCards.length === 2) {
      setTimeout(() => this.checkMatch(), 700);
    }
  }

  checkMatch() {
    const [c1, c2] = this.flippedCards;

    if (c1.icon === c2.icon && c1.icon !== 'fas fa-question-circle') {
      c1.matched = true;
      c2.matched = true;

      // Add points
      if (this.currentPlayer === 1) this.score1++;
      else this.score2++;
    } else {
      c1.flipped = false;
      c2.flipped = false;

      // Change player turn
      this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
    }

    this.flippedCards = [];
  }
}
