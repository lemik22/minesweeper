import { GameInteraction } from "../game-interaction/GameInteraction";
import { GameConfig, GameModel } from "../game-logic";
import { FieldNavigator } from "../game-logic/FieldNavigator";

export class GameSession {
  readonly gameModel: GameModel
  readonly gameInteraction: GameInteraction
  readonly config: GameConfig
  
  constructor(config: GameConfig) {
    this.config = config
    const fieldNavigator = new FieldNavigator(config)
    this.gameModel = new GameModel(config, fieldNavigator)
    this.gameInteraction = new GameInteraction(this.gameModel, fieldNavigator)
  }
}