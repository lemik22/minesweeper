import { FieldNavigator } from "./FieldNavigator";
import { CellModel } from "./CellModel";
import type { GameConfig } from "./GameConfig";
import { shuffleArray } from "./utils/shuffleArray";

type FinishGameInfo =
  | { isWin: true }
  | { isWin: false; explodedCellId: number }

export type GameOutcome = 'WIN' | 'LOSE'

export type GameState =
  | { phase: 'NOT_STARTED' }
  | { phase: 'IN_PROGRESS' }
  | { phase: 'FINISHED'; outcome: GameOutcome }

export type GameEvent =
  | { type: 'REVEAL' }
  | { type: 'TOGGLE_FLAG' }
  
export type RevealResult =
  | { isRevealed: false }
  | { isRevealed: true; isExploded: true; explodedCellId: number }
  | { isRevealed: true; isExploded: false }

type GameModelSnapshot = {
  gameState: GameState;
  startedAt?: number;
  finishedAt?: number;
  remainingFlagsCount: number;
}

export class GameModel {
  config: GameConfig
  gameState: GameState = { phase: "NOT_STARTED" }
  
  private revealedCellCount = 0
  private fieldNavigator: FieldNavigator
  private cells: CellModel[]
  
  private startedAt?: number
  private finishedAt?: number
  private remainingFlagsCount: number
  
  private snapshot: GameModelSnapshot
  private listeners: Set<() => void> = new Set()
  
  constructor(config: GameConfig, fieldNavigator: FieldNavigator) {
    this.config = config
    
    this.fieldNavigator = fieldNavigator
    this.cells = this.createCells(config)
    
    this.remainingFlagsCount = config.minesCount
    this.snapshot = this.createSnapshot()
  }
  
  getSnapshot() {
    return this.snapshot
  }
  
  subscribe(cb: () => void): () => void {
    this.listeners.add(cb)
    return () => this.listeners.delete(cb)
  }
  
  getCellModelSnapshot(id: number) {
    return this.cells[id].getSnapshot()
  }
  
  subscribeToCellModel(id: number, cb: () => void) {
    return this.cells[id].subscribe(cb)
  }
  
  sendEvent(cellId: number, event: GameEvent) {
    if (this.gameState.phase === 'FINISHED') return
    
    switch (event.type) {
      case "REVEAL": return this.handleRevealEvent(cellId)
      case "TOGGLE_FLAG": return this.handleToggleFlagEvent(cellId)
    }
  }
  
  // event handlers
  
  private handleRevealEvent(cellId: number) {
    const snapshot = this.getCellModelSnapshot(cellId)
    
    let revealResult: RevealResult | null = null
    if (snapshot.state === 'hidden') {
      if (this.gameState.phase === 'NOT_STARTED') {
        this.initGame(cellId)
      }
      
      revealResult = this.floodReveal(cellId)
    }
    else if (snapshot.state === 'revealed') {
      revealResult = this.revealAdjacentHiddenCells(cellId)
    }
    
    if (!revealResult?.isRevealed) return
    
    if (revealResult.isExploded) {
      this.finishGame({
        isWin: false,
        explodedCellId: revealResult.explodedCellId
      })
    } else {
      const needRevealCell = this.config.cellCount - this.config.minesCount 
      if (needRevealCell === this.revealedCellCount) {
        this.finishGame({ isWin: true })
      }
    }
  }
  
  private handleToggleFlagEvent(cellId: number) {
    const cell = this.cells[cellId]
    const snapshot = this.getCellModelSnapshot(cellId)
    
    if (snapshot.state === 'flagged') {
      cell.setState('hidden')
      
      this.remainingFlagsCount++
      this.refreshAndPublishSnapshot()
    }
    else if (snapshot.state === 'hidden') {
      cell.setState('flagged')
      
      this.remainingFlagsCount--
      this.refreshAndPublishSnapshot()
    }
  }
  
  // reveal
  
  private floodReveal(startCellId: number): RevealResult{
    const stack: number[] = [startCellId]
    const processed = new Set<number>()
    
    while (stack.length > 0) {
      const cellId = stack.pop()!;
      if (processed.has(cellId)) continue
      processed.add(cellId)
      
      const cell = this.cells[cellId]
      const snapshot = this.getCellModelSnapshot(cellId)
      
      if (snapshot.state !== 'hidden') continue
      
      cell.setState('revealed')
      this.revealedCellCount++
      const revealedSnapshot = this.getCellModelSnapshot(cellId);
      if (revealedSnapshot.state !== 'revealed') continue
      
      if (revealedSnapshot.info.isMine) {
        return { isRevealed: true, isExploded: true, explodedCellId: cellId }
      }
      
      if (revealedSnapshot.info.adjacentMines === 0) {
        this.fieldNavigator
          .getNeighborIds(cellId)
          .forEach(id => stack.push(id))
      }
    }
    return { isRevealed: true, isExploded: false }
  }
  
  private revealAdjacentHiddenCells(revealedCellId: number): RevealResult {
    const revealedCellSnapshot = this.getCellModelSnapshot(revealedCellId)
    if (
      revealedCellSnapshot.state !== 'revealed' ||
      revealedCellSnapshot.info.isMine ||
      revealedCellSnapshot.info.adjacentMines === 0
    ) {
      return { isRevealed: false }
    }
    
    const neighborSnapshots = this.fieldNavigator
      .getNeighborIds(revealedCellId)
      .map((id) => this.getCellModelSnapshot(id)) 
    
    const hiddenCellIds = neighborSnapshots
      .filter((snapshot) => snapshot.state === 'hidden')
      .map((snapshot) => snapshot.id)
    
    const flagCount = neighborSnapshots
      .filter((snapshot) => snapshot.state === 'flagged')
      .length
    
    if (revealedCellSnapshot.info.adjacentMines === flagCount) {
      for (const id of hiddenCellIds) {
        const result = this.floodReveal(id)
        if (result.isRevealed && result.isExploded) return result
      }
      return { isRevealed: true, isExploded: false }
    }
    
    return { isRevealed: false }
  }
  
  // snapshot
  
  private refreshAndPublishSnapshot() {
    this.snapshot = this.createSnapshot()
    for(const cb of this.listeners) {
      cb()
    }
  }
  
  private createSnapshot(): GameModelSnapshot {
    return {
      gameState: this.gameState,
      startedAt: this.startedAt,
      finishedAt: this.finishedAt,
      remainingFlagsCount: this.remainingFlagsCount
    }
  }
  
  // finish game
  
  private finishGame(info: FinishGameInfo) {
    this.finishedAt = Date.now()
    
    if (info.isWin) {
      this.gameState = { phase: 'FINISHED', outcome: "WIN" }
      this.remainingFlagsCount = 0
      this.flagAllMiness()
    } else {
      this.gameState = { phase: 'FINISHED', outcome: "LOSE" }
      this.revealAllMines(info.explodedCellId)
    }
    
    this.refreshAndPublishSnapshot()
  }
  
  private flagAllMiness() {
    this.cells.forEach((cell) => cell.flaggedIfMine())
  }
  
  private revealAllMines(explodedCellId: number) {
    this.cells.forEach((cell) => cell.revealIfMine(explodedCellId))
  }
  
  // init
  
  private createCells(config: GameConfig): CellModel[] {
    return Array.from({ length: config.cellCount }, (_, id) => new CellModel(id))
  }
  
  private initGame(startCellId: number) {
    const safeCellsId = this.determineSafeCells(startCellId)
    const minesIdList = this.createMinesIdList(safeCellsId)
    
    const adjacentMinesList = Array.from({ length: this.cells.length }, () => 0)
    minesIdList.forEach((mineId) => {
      const neighborIds = this.fieldNavigator.getNeighborIds(mineId)
      neighborIds.forEach((id) => adjacentMinesList[id] += 1)
    })
    
    this.cells.forEach((cell) => {
      const id = cell.id
      minesIdList.includes(id)
        ? cell.init({ isMine: true })
        : cell.init({ isMine: false, adjacentMines: adjacentMinesList[id] })
    })
    
    this.gameState = { phase: 'IN_PROGRESS' }
    
    this.startedAt = Date.now()
    this.refreshAndPublishSnapshot()
  }
  
  private determineSafeCells(centerCellId: number) {
    const totalFreeCells = this.config.cellCount - this.config.minesCount
    if (totalFreeCells <= 9) {
      return [centerCellId]
    }
    if (this.config.cellCount <= 25) {
      return [centerCellId]
    }
    const neighborIds = this.fieldNavigator.getNeighborIds(centerCellId)
    return [...neighborIds, centerCellId]
  }
  
  private createMinesIdList(safeCellIds: number[]): number[] {
    const cellIds = this.cells.map((cell) => cell.id)
    const shuffledIds = shuffleArray(cellIds)
    const mines = []
    
    for (let i = 0; i < shuffledIds.length && mines.length < this.config.minesCount; i++) {
      const id = shuffledIds[i]
      if (!safeCellIds.includes(id)) {
        mines.push(id)
      }
    }
    return mines
  }
}