import Component from 'react';
export type ErrCallbackType = (err: { [key: string]: string }) => void

 export type BlindsConfigParams={
  location : string,
    amount: number,
    'system-duo': boolean,
    knitting : string, //tejido
    model?: string,
    color?: string,
    with: number,
    heigth: number,
    operation: string,
    connection: string,
    tube: number,
    'ctrl-brand'?: string,
    'ctrl-code'?:string,
    'ctrl-description'?: string,
    'model-back'?: string,
    'color-back'?: string,
    'ride-heigth-nigth': number,
    'fall-nigth':boolean,
    'ride-height': number,
    fall: string,
    'controller-side': string,
    support: string,
    cassette: string,
    'motor-brand': string,
    'motor-code': string,
    'motor-desc': string,
    'motor-side': string
}

export type ResumenDataType ={
    id: number,
    type_conexion: string,
    amount: number,
    with: string,
    height: string,
    knitting: string,
    operation: string,
    'controller-side': string,
    fall: string,
    support: string,
    'type-casssette':string,
    'size-casssette':number,
    tube:string
}
/*export type BlindsParams={
    location : string,
    amount: number,
    'system-duo': boolean,
    knitting : string, //tejido
    model?: object[] | null,
    color?: object[] | null,
    with: number,
    heigth: number,
    operation: string,
    connection: string,
    tube: number
}

export type DuoBlindsParams={
  'model-back': string,
  'color-back': string,
  'ride-heigth-nigth': number,
  'fall-nigth':boolean
}

export type ManualOverrideParams ={
    'ride-height': number,
    fall: string,
    'controller-side': string,
    support: string
}

export type MotorOverrideParams ={
  motor: string,
  cassette: string,
  'motor-code': string,
  'motor-desc': string,
  'motor-side': string,
  fall: string,
  support: string
}

export type CtrlParams={
  'ctrl-brand': string,
  'ctrl-code': string,
  'ctrl-description': string,
  'ctrl-amount': 0
}*/

export type ComponentsDataType={
  id: number,
  componentCode: string,
  ComponentName: string, 
  with: number,
  heigth: number,
  tube: string
}


export type BlindsValues={
  objFabrics: ComponentsDataType | null,
  setObjFabrics: (value:ComponentsDataType | null) => void,
  blindsConfig: (params:BlindsConfigParams, errorCallback?: ErrCallbackType) => void
  //components: ComponentsDataType | null,
  // blinds: (params: BlindsParams, errorCallback?: ErrCallbackType) => void,
  // duoBlinds: (params: DuoBlindsParams, errorCallback?: ErrCallbackType) => void,
  // manualOverride: (params: ManualOverrideParams, errorCallback?: ErrCallbackType) => void,
  // motorOverride: (params: MotorOverrideParams, errorCallback?: ErrCallbackType) => void,
  // ctrl: (params: CtrlParams, errorCallback?: ErrCallbackType) => void
}

// export type ResumeOperationManualValuesType ={
//   setConnection: (value: BlindsDataType | null) => void,
//   setAmount:(value: BlindsDataType | null) => void,
//   setWith:(value: BlindsDataType | null) => void,
//   setHeight: (value: BlindsDataType | null) => void,
//   setKnitting: (value: BlindsDataType | null) => void,
//   setOperation: (value: BlindsDataType | null) => void,
//   setTensile: (value: string) => void, //?
//   setControllerSide:(value: ManualOverrideDataType | null) => void,
//   setFall: (value: ManualOverrideDataType | null) => void,
//   setSupport: (value: ManualOverrideDataType | null) => void,
//   setBase:(value: string) => void,//?
//   setTube: (value: BlindsDataType | null) => void,
//   setDuo:(value: BlindsDataType | null) => void,
// }

// export type ResumeOperationMotorValuesType ={
//   setConnection: (value: BlindsDataType | null) => void,
//   setAmount:(value: BlindsDataType | null) => void,
//   setWith:(value: BlindsDataType | null) => void,
//   setHeight: (value: BlindsDataType | null) => void,
//   setKnitting: (value: BlindsDataType | null) => void,
//   setOperation: (value: BlindsDataType | null) => void,
//   setCassette: (value: MotorOverrideDataType | null) => void, //?
//   setMotorSide:(value: MotorOverrideDataType | null) => void,
//   setCtrlBrand:(value: CtrlDataType | null) => void,
//   setCtrlDesc:(value: CtrlDataType | null) => void,
//   setFall: (value: MotorOverrideDataType | null) => void,
//   setSupport: (value: MotorOverrideDataType | null) => void,
//   setBase:(value: string) => void,//?
//   setTube: (value: BlindsDataType | null) => void,
//   setDuo:(value: BlindsDataType | null) => void,
// }
