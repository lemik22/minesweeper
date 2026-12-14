export type CellPressState =
  | 'idle'
  | 'left-pressed'
  | 'chord-pressed'

export type CellPressSnapshot = {
  state: CellPressState
}

export class CellPressStore {
  private state: CellPressState = 'idle'
  
  private snapshot: CellPressSnapshot = this.createSnapshot()
  private listeners: Set<() => void> = new Set()
  
  setState(state: CellPressState) {
    this.state = state
    this.refreshAndPublishSnapshot()
  }
  
  subscribe(cb: () => void): () => void {
    this.listeners.add(cb)
    return () => this.listeners.delete(cb)
  }
  
  getSnapshot(): CellPressSnapshot {
    return this.snapshot
  }
  
  private refreshAndPublishSnapshot() {
    this.snapshot = this.createSnapshot()
    for(const cb of this.listeners) {
      cb()
    }
  }
  
  private createSnapshot(): CellPressSnapshot {
    return { state: this.state }
  }
}