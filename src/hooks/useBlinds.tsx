import { useContext } from 'react'
import { BlindsContext } from 'src/context/BlindsContext'

export const useBlinds = () => useContext(BlindsContext)