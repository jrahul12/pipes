import { Component, OnInit } from '@angular/core';
import { Iplayer } from '../../model/players';
import { playerData } from '../../const/players';

@Component({
  selector: 'app-players',
  templateUrl: './players.component.html',
  styleUrls: ['./players.component.scss']
})
export class PlayersComponent implements OnInit {

  playerArr: Iplayer[] = playerData

  searchVal: string = ''

  selectedVal: string = ''

  constructor() { }

  ngOnInit(): void {
  }

}
