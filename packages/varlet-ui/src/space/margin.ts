import { type SpaceDirection, type SpaceJustify } from './props'

export interface SpaceMarginOptions {
  direction: SpaceDirection
  justify: SpaceJustify
  index: number
  lastIndex: number
}

const PACKED_JUSTIFY_MODES: SpaceJustify[] = ['flex-start', 'center', 'flex-end', 'start', 'end']

export function half(value: string) {
  return `calc(${value} / 2)`
}

export function computeMargin(y: string, x: string, options: SpaceMarginOptions) {
  const { direction, justify, index, lastIndex } = options

  if (direction === 'column' && index !== lastIndex) {
    return `0 0 ${y} 0`
  }
  if (direction !== 'row') {
    return '0'
  }

  const halfY = half(y)
  if (PACKED_JUSTIFY_MODES.includes(justify)) {
    if (index !== lastIndex) {
      return `${halfY} ${x} ${halfY} 0`
    }
    return `${halfY} 0`
  }

  const halfX = half(x)
  if (justify === 'space-around') {
    return `${halfY} ${halfX}`
  }
  if (justify !== 'space-between') {
    return '0'
  }
  if (index === 0) {
    return `${halfY} ${halfX} ${halfY} 0`
  }
  if (index === lastIndex) {
    return `${halfY} 0 ${halfY} ${halfX}`
  }

  return `${halfY} ${halfX}`
}
