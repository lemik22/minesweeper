import type { GameConfig } from ".";

export class FieldNavigator {
  private directions = [
    [-1, -1], [0, -1], [1, -1],
    [-1,  0],          [1,  0],
    [-1,  1], [0,  1], [1,  1],
  ]
  
  constructor(private config: GameConfig) {}
  
  public getNeighborIds(id: number): number[] {
    const [cellX, cellY] = this.cellIdToXY(id)
    
    const cellsAround: number[] = []
    for (const [dx, dy] of this.directions) {
      const nx = cellX + dx
      const ny = cellY + dy
      
      if (this.isCellInBounds(nx, ny)) {
        const currentCellId = this.cellXYToId(nx, ny)
        cellsAround.push(currentCellId)
      }
    }
    return cellsAround
  }
  
  private isCellInBounds(x: number, y: number): boolean {
    return (x >= 0 && x < this.config.cols) && (y >= 0 && y < this.config.rows)
  }
  
  private cellIdToXY(id: number): [number, number] {
    const x = id % this.config.cols
    const y = Math.floor(id / this.config.cols)
    return [x, y]
  }
  
  private cellXYToId(x: number, y: number): number {
    return x + (y * this.config.cols)
  }
}