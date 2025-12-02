
import { Routes } from '@angular/router';
import { Body } from './body/body';
import { Tictoktoe } from './tictoktoe/tictoktoe';
import { MemoryGame } from './memory-game/memory-game';

export const routes: Routes = [
  { path: '', component: Body },

  { path: 'game/tictactoe', component: Tictoktoe },
  { path: 'game/memory', component: MemoryGame },

  // future games:
  // { path: 'game/ludo', component: LudoComponent },
  // { path: 'game/chess', component: ChessComponent },
];
