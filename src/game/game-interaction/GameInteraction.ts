import type { GameModel } from "../game-logic";
import type { FieldNavigator } from "../game-logic/FieldNavigator";
import type { MouseInfo } from "../mouse-info";
import { CellPressStore, type CellPressState } from "./CellPressStore";
import type { CellInteractionEvent } from "./types/CellInteractionEvent";

export class GameInteraction {
  private cellPressStores: CellPressStore[]
  private gameModel: GameModel
  private fieldNavigator: FieldNavigator
  private chordPressedCellIds: number[] = []
  
  private readonly handlers = {
    'MOUSE:PRESS:left': (id: number) => this.press(id),
    'MOUSE:PRESS:right': (id: number) => this.toggleFlag(id),
    'MOUSE:RELEASE:left': (id: number) => this.reveal(id),
    'MOUSE:ENTER': (id: number, mouseInfo: MouseInfo) => this.mouseEnter(id, mouseInfo),
    'MOUSE:LEAVE': (id: number, mouseInfo: MouseInfo) => this.mouseLeave(id, mouseInfo),
    
    'TOUCH:FAST_PRESS': (id: number) => this.reveal(id),
    'TOUCH:LONG_PRESS': (id: number) => this.toggleFlag(id),
    'PEN:FAST_PRESS': (id: number) => this.reveal(id),
    'PEN:LONG_PRESS': (id: number) => this.toggleFlag(id),
  }
  
  constructor(gameModel: GameModel, fieldNavigator: FieldNavigator) {
    this.gameModel = gameModel
    this.fieldNavigator = fieldNavigator 
    this.cellPressStores = this.createCellPressStores()
  }
  
  subscribeToCellPressStore(id: number, cb: () => void): () => void {
    return this.cellPressStores[id].subscribe(cb)
  }
  
  getCellPressStoreSnapshot(id: number) {
    return this.cellPressStores[id].getSnapshot()
  }
  
  sendCellEvent(cellId: number, event: CellInteractionEvent) {
    const { gameState } = this.gameModel.getSnapshot()
    if (gameState.phase === 'FINISHED') return
    
    const { name, type } = event
    
    if (type === 'MOUSE') {
      const triggeredButton = event.mouseInfo.triggeredButton
      switch (name) {
        case "PRESS":
          if (triggeredButton) {
            this.handlers[`${type}:${name}:${triggeredButton}`](cellId)
          }
          break
        case "RELEASE":
          if (triggeredButton === 'left') {
            this.handlers[`${type}:${name}:${triggeredButton}`](cellId)
          }
          break
        case "ENTER":
        case "LEAVE":
          this.handlers[`${type}:${name}`](cellId, event.mouseInfo)
      }
    } else {
      this.handlers[`${type}:${name}`]?.(cellId)
    }
  }
  
  private press(cellId: number) {
    this.chordPressIfCellRevealed(cellId)
    this.setCellPressState(cellId, 'left-pressed')
  }
  
  private reveal(cellId: number) {
    this.clearChordPressedCells()
    this.setCellPressState(cellId, 'idle')
    this.gameModel.sendEvent(cellId, { type: "REVEAL" })
  }
  
  private toggleFlag(cellId: number) {
    this.gameModel.sendEvent(cellId, { type: 'TOGGLE_FLAG' })
  }
  
  private mouseLeave(cellId: number, { pressedButton }: MouseInfo) {
    if (pressedButton) {
      this.clearChordPressedCells()
      this.setCellPressState(cellId, 'idle')
    }
  }
  
  private mouseEnter(cellId: number, { pressedButton }: MouseInfo) {
    if (pressedButton === 'left') {
      this.chordPressIfCellRevealed(cellId)
      this.setCellPressState(cellId, 'left-pressed')
    }
  }
  
  private clearChordPressedCells() {
    this.chordPressedCellIds.forEach((id) => this.setCellPressState(id, 'idle'))
    this.chordPressedCellIds = []
  }
  
  private chordPressIfCellRevealed(cellId: number) {
    const modelSnapshot = this.gameModel.getCellModelSnapshot(cellId)
    if (modelSnapshot.state !== 'revealed') return
    if (modelSnapshot.info.isMine) return
    if (modelSnapshot.info.adjacentMines === 0) return
    
    this.fieldNavigator
      .getNeighborIds(cellId)
      .map((id) => this.gameModel.getCellModelSnapshot(id))
      .filter((snapshot) => snapshot.state === 'hidden')
      .forEach((snapshot) => {
        this.setCellPressState(snapshot.id, 'chord-pressed')
        this.chordPressedCellIds.push(snapshot.id)
      })
  }
  
  private createCellPressStores(): CellPressStore[] {
    const gameConfig = this.gameModel.config
    const cellIds = Array.from({ length: gameConfig.cellCount }, (_, i) => i)
    return cellIds.map(() => new CellPressStore())
  }
  
  private setCellPressState(id: number, state: CellPressState) {
    this.cellPressStores[id].setState(state)
  }
}