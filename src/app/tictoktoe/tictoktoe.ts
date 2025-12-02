import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tictoktoe',
  standalone: true,
  imports: [Header, Footer, CommonModule],
  templateUrl: './tictoktoe.html',
  styleUrls: ['./tictoktoe.css', './tictoktoe2.css'],
})
export class Tictoktoe {

  player1 = '';
  player2 = '';
  gameStarted = false;
  isLoading = true;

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
    
    this.gameStarted = true;
    this.statusMessage = this.player1 + "'s turn"; // First turn = Player1
  }

  /** BOARD LOGIC **/
  board: any[] = ["", "", "", "", "", "", "", "", ""];
  boxColor: string[] = Array(9).fill("#ffffff");

  // Icons
  iconX = `<i class='fa-solid fa-x' style='font-size:40px;color:#ff4444'></i>`; // player1
  iconO = `<i class='fa-solid fa-o' style='font-size:40px;color:#00bfff'></i>`; // player2

  currentPlayer: "X" | "O" = "X";
  statusMessage = "";

  winningCells: number[] = [];


  /** Returns current player's name **/
  getCurrentPlayerName() {
    return this.currentPlayer === "X" ? this.player1 : this.player2;
  }


  makeMove(index: number) {
    if (this.board[index] !== "" || this.checkWinner()) return;

    // Put icon instead of X/O
    this.board[index] = this.currentPlayer === "X" ? this.iconX : this.iconO;

    // Box color when clicked
    this.boxColor[index] = this.currentPlayer === "X" ? "#021257ff" : "#ec390cff";

    // Check winner
    let win = this.checkWinner();

    if (win) {
      this.statusMessage = this.getCurrentPlayerName() + " Wins! 🎉";

      // Green highlight for winning boxes
      win.forEach(i => {
        this.boxColor[i] = "#077e07ff";
      });

      return;
    }

    // Draw
    if (!this.board.includes("")) {
      this.statusMessage = "It's a Draw! 😐";
      return;
    }

    // Switch turn
    this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";
    this.statusMessage = this.getCurrentPlayerName() + "'s turn";
  }


  /** WIN CHECKER **/
  checkWinner(): number[] | null {
    const winPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];

    for (let pattern of winPatterns) {
      let [a, b, c] = pattern;

      if (
        this.board[a] !== "" &&
        this.board[a] === this.board[b] &&
        this.board[a] === this.board[c]
      ) {
        this.winningCells = pattern;
        return pattern;
      }
    }
    return null;
  }


  resetGame() {
    this.board = ["", "", "", "", "", "", "", "", ""];
    this.boxColor = Array(9).fill("#ffffff");
    this.currentPlayer = "X";
    this.winningCells = [];
    this.statusMessage = this.player1 + "'s turn";
  }
}
