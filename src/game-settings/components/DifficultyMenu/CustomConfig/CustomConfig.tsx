import clsx from 'clsx'
import styles from './CustomConfig.module.css'
import { useState } from 'react'
import { Input } from '@/ui/Input/Input'
import { Button } from '@/ui/Button/Button'
import type { Stringify } from '@/game-settings/types/Stringify'
import { getEntries } from '@/game/game-logic/utils/getEntries'
import type { DifficultyParams } from '@/game/game-logic'

type Props = {
  isOpen: boolean;
  onSelect: (params: Extract<DifficultyParams, { name: 'custom' }>) => void;
}

type CustomDifficultyParams = Omit<
  Extract<DifficultyParams, { name: 'custom' }>,
  'name'
>

type FormParams = Stringify<CustomDifficultyParams>

export function CustomConfig({ isOpen, onSelect }: Props) {
  const [configParams, setConfigParams] = useState<FormParams>({
    cols: '',
    rows: '',
    minesCount: ''
  })
  
  const [
    fieldValidity,
    setFieldValidity
  ] = useState<Record<keyof FormParams, boolean>>({
    cols: true,
    rows: true,
    minesCount: true
  })
  
  function resetFieldsValidity() {
    setFieldValidity({
      cols: true,
      rows: true,
      minesCount: true
    })
  }
  
  function invalidateField(key: keyof FormParams) {
    setFieldValidity(prev => ({
      ...prev,
      [key]: false
    }))
  }
  
  function handleChangeParam(key: keyof FormParams, value: string) {
    setConfigParams(prev => ({
      ...prev,
      [key]: value 
    }))
  }
  
  function handleCreate() {
    let isValidParams: boolean = true
    
    for (const [key, value] of getEntries(configParams)) {
      if (value === '') {
        invalidateField(key)
        isValidParams = false
      }
    }
    
    if (isValidParams) {
      resetFieldsValidity()
      onSelect({
        name: 'custom',
        cols: Number(configParams.cols),
        rows: Number(configParams.rows),
        minesCount: Number(configParams.minesCount)
      })
    }
  }
  
  return (
    <div className={clsx({
      [styles.customConfig]: true,
      [styles.show]: isOpen
    })}>
      <Input label='Width'
        value={configParams.cols}
        onChange={(e) => handleChangeParam('cols', e.target.value)}
        isValid={fieldValidity.cols}
      />
      <Input
        label='Height'
        value={configParams.rows}
        onChange={(e) => handleChangeParam('rows', e.target.value)}
        isValid={fieldValidity.rows}
      />
      <Input
        label='Mines'
        value={configParams.minesCount}
        onChange={(e) => handleChangeParam('minesCount', e.target.value)}
        isValid={fieldValidity.minesCount}
      />
      <Button
        text='Create'
        onClick={handleCreate}
      />
    </div>
  )
}
