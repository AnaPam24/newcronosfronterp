// ** React Imports
import React,{ createContext, useEffect, useState, ReactNode, Component, RefObject } from 'react';
// ** Axios
import axios from 'axios'
// ** Config
import conponentConfig from 'src/configs/components'
// ** Types
import { BlindsValues, BlindsConfigParams, ErrCallbackType } from './typesBlinds';
import { object } from '@ucast/core';
// ** Defaults
//const apiComponentsInfoInfo = `${components.apiKnittingInfo}/${components.apiKnittingInfo}`;

 const models ={
  Allegro:'Allegro',
  Baru: 'Baru',
  Bryson:'Bryson',
  Ibiza:'Ibiza'
 }

const colors={
  Ivory:'0-002-A1-02110 Ivory',
  Grey: '0-002-A1-03110 Grey',
  Black:'0-002-A1-04110 Black'
}

  const defaultProvider: BlindsValues = {
    objFabrics: null,
    setObjFabrics:()=> null,
    blindsConfig:()=>null
  }

  export const BlindsContext = createContext()

 
  export const BlindsProvider = ({ children }: any) => {
    const[colorValue, setColorValue] = useState<string[]>(
      [colors.Ivory, colors.Grey, colors.Black])
    const[modelValue, setModelValue] = useState<string[]>(
        [models.Allegro,models.Baru,models.Bryson,models.Ibiza])
    
    const handleBlind = (params: BlindsConfigParams, errorCallback?: ErrCallbackType) => {  
          params.location,
          params.amount,
          params['system-duo'],
          params.knitting,
          params.model,
          params.color,
          params.with,
          params.heigth,
          params.operation,
          params.connection,
          params.tube,
          params['ctrl-brand'],
          params['ctrl-code'],
          params['ctrl-description'],
          params['model-back'],
          params['color-back'],
          params['ride-heigth-nigth'],
          params['fall-nigth'],
          params['ride-height'],
          params.fall,
          params['controller-side'],
          params.support,
          params.cassette,
          params['motor-brand'],
          params['motor-code'],
          params['motor-desc'],
          params['motor-side']
    }
      return (<BlindsContext.Provider value={{colorValue,setColorValue,modelValue,setModelValue}}>
              {children}
              </BlindsContext.Provider>
      )
  }
  



