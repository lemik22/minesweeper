export type DifficultyParams =
  | { name: 'easy' }
  | { name: 'medium' }
  | { name: 'hard' }
  | { name: 'custom'; cols: number; rows: number; minesCount: number }

export class GameConfig {
  difficultyName: DifficultyParams['name']
  cols: number
  rows: number
  minesCount: number
  cellCount: number
  
  constructor(
    params: DifficultyParams
  ) {
    this.difficultyName = params.name
    switch (params.name) {
      case "easy":
        this.cols = 9
        this.rows = 9
        this.minesCount = 10
        break
      
      case "medium":
        this.cols = 16
        this.rows = 16
        this.minesCount = 40
        break
      
      case "hard":
        this.cols = 30
        this.rows = 16
        this.minesCount = 99
        break
      
      case "custom":
        this.validateCustomConfig(params)
        this.cols = params.cols
        this.rows = params.rows
        this.minesCount = params.minesCount
        break
      
      default:
        throw new Error('Не валидная сложность')
    }
    this.cellCount = this.cols * this.rows
  }
  
  private validateCustomConfig(params: Extract<DifficultyParams, { name: 'custom' }>) {
    if (params.cols < 1) {
      throw new Error('Колонок не может быть меньше одной')
    }
    
    if (params.rows < 1) {
      throw new Error('Строк не может быть меньше одной')
    }
    
    if (params.minesCount < 1) {
      throw new Error('Мин не может быть меньше одной')
    }
    
    if (params.minesCount >= params.cols * params.rows) {
      throw new Error('Мин не может быть больше либо равно колличеству клеток')
    }
  }
}