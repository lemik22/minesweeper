type CellState =
  | 'hidden'
  | 'flagged'
  | 'revealed'

export type CellInfo =
  | { isMine: true; mineType: 'flagged-mine' | 'mine' | 'exploded-mine' }
  | { isMine: false; adjacentMines: number }

export type InitCellInfo =
  | { isMine: true }
  | { isMine: false; adjacentMines: number }

export type CellModelSnapshot =
  | { id: number; state: 'hidden' }
  | { id: number; state: 'flagged' }
  | { id: number; state: 'revealed'; info: CellInfo }


export class CellModel {
  public readonly id: number
  
  private state: CellState = 'hidden'
  
  private info!: CellInfo
  
  private snapshot: CellModelSnapshot
  private listeners: Set<() => void> = new Set()
  
  constructor(id: number) {
    this.id = id
    this.snapshot = this.createSnapshot()
  }
  
  init(cellInfo: InitCellInfo) {
    this.info = cellInfo.isMine
      ? {...cellInfo, mineType: 'mine' }
      : cellInfo
    this.refreshAndPublishSnapshot()
  }
  
  setState(state: CellState) {
    this.state = state
    this.refreshAndPublishSnapshot()
  }
  
  revealIfMine(explodedCellId: number) {
    if (!this.info.isMine) return
    
    if (explodedCellId === this.id) {
      this.info.mineType = 'exploded-mine' 
    }
    else if (this.state === 'flagged') {
      this.info.mineType = 'flagged-mine' 
    }
    else {
      this.info.mineType = 'mine' 
    }
    
    this.setState('revealed')
  }
  
  flaggedIfMine() {
    if (this.info.isMine && this.state !== 'flagged') {
      this.setState('flagged')
    }
  }
  
  subscribe(cb: () => void): () => void {
    this.listeners.add(cb)
    return () => this.listeners.delete(cb)
  }
  
  getSnapshot(): CellModelSnapshot {
    return this.snapshot
  }
  
  private refreshAndPublishSnapshot() {
    this.snapshot = this.createSnapshot()
    for(const cb of this.listeners) {
      cb()
    }
  }
  
  private createSnapshot(): CellModelSnapshot {
    return this.state === 'revealed'
      ? { id: this.id, state: this.state, info: this.info }
      : { id: this.id, state: this.state }
  }
}