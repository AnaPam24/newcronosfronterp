import Grid from '@mui/material/Grid'
import FormControl from '@mui/material/FormControl'
import TextField from '@mui/material/TextField'
import FormHelperText from '@mui/material/FormHelperText'
import FormControlLabel from '@mui/material/FormControlLabel'
import InputLabel from '@mui/material/InputLabel'
import Select, { SelectChangeEvent } from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Radio from '@mui/material/Radio'
import FormLabel from '@mui/material/FormLabel'
import Button from '@mui/material/Button'
import RadioGroup from '@mui/material/RadioGroup'
import IconButton from '@mui/material/IconButton'
import ClearIcon from '@mui/icons-material/Clear'
import AddIcon from '@mui/icons-material/Add'
import { ChangeEvent, Fragment, MouseEvent, useState, useEffect, useRef, Component, SyntheticEvent, JSXElementConstructor, ElementType, ReactElement } from 'react';
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup/dist/yup'
import React from 'react'
import * as yup from 'yup'
import AddCtrl from './AddCtrl'
import { ReactJSXElement } from '@emotion/react/types/jsx-namespace'

//Interface

interface manualOverride{
    'ride-height': number,
    fall: string,
    'controller-side': string,
    support: string
  }

  interface motorOverride{
    motor: string,
    cassette: string,
    'motor-side': string,
    fall: string,
    support: string
  }
//Values
  const defaultManualOverrideValues ={
    'ride-height': 0,
    'ride-height-nigth': 0,
    fall: '',
    'fall-nigth': '',
    'controller-side': '',
    support: ''
  }

  const defaultMotorOverrideValues ={
    motor: '',
    cassette: '',
    'motor-side': '',
    fall: '',
    support: ''
  }
  //Validation
  const manualOverrideShema = yup.object().shape({
    'ride-height': yup.number().required(),
    fall: yup.string().required(),
    'controller-side': yup.string().required(),
    support: yup.string().required()
  })

  const motorOverrideShema = yup.object().shape({
    motor: yup.string().required(),
    cassette: yup.string().required(),
    'motor-side': yup.string().required(),
    fall: yup.string().required(),
    support: yup.string().required()
  })

  

  class ctrlAdd extends React.Component {
    render() {
      return <AddCtrl/>;
    }
  }
  
  const BlindsDrive=()=>{
    const [state, setState] = useState('manual')
    const [count, setCount] = useState(0)
    const [show, setShow] = useState(true)
    const [ctrlList, setCtrlList] = useState([])

    const {
      reset: manualOverrideReset,
      control: manualOverrideControl,
      handleSubmit: handleManualOverrideSubmit,
      formState: { errors: manualOverrideErrors }
      } = useForm({
      defaultValues: defaultManualOverrideValues,
      resolver: yupResolver(manualOverrideShema)
    })

    const {
      reset: motorOverrideReset,
      control: motorOverrideControl,
      handleSubmit: handleMotorOverrideSubmit,
      formState: { errors: motorOverrideErrors }
      } = useForm({
      defaultValues: defaultMotorOverrideValues,
      resolver: yupResolver(motorOverrideShema)
      })

    // ** Vars radioAccion 
    const errorAction = [state].filter(v => v).length !== 2

    const handleOnChange = (event: ChangeEvent<HTMLInputElement>) => {
      setState((event.target as HTMLInputElement).value);
    }; 

   /* const onAddBtnClick = event => {
      setCtrlList(ctrlList.concat(ctrlAdd key={ctrlList.length}));
    };*/

    const onSubmit = (event: SyntheticEvent) => {    
      event.preventDefault()
   }

    if(state == 'manual')
              return (
                <form key={1} onSubmit={onSubmit}>
                  <Grid container spacing={6}>
                      <Grid item xs={12}>
                        <Grid item xs={12} sm={6}>
                          <FormControl>
                          <FormLabel>Accionamiento</FormLabel>
                         
                          <RadioGroup row  aria-label='control' name='control'   onChange={handleOnChange}>
                            <FormControlLabel
                            value='manual'
                            control={<Radio />} 
                            label='Manual'
                            />
                            <FormControlLabel
                              value='motorizada'
                              control={<Radio />} 
                              label='Motorizado'
                            />
                          </RadioGroup>
                          </FormControl>
                       </Grid>
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                              <Controller
                              name='ride-height'
                              control={manualOverrideControl}
                              rules={{ required: true }}
                              render={({ field: { value, onChange } }) => (
                            <TextField
                              value={value}
                              label='Altura de mando:'
                              onChange={onChange}
                              error={Boolean(manualOverrideErrors['ride-height'])}
                              placeholder='0'
                              aria-describedby='stepper-linear-blind-amount'
                            />
                            )}
                            />
                              {manualOverrideErrors['ride-height'] && (
                                <FormHelperText sx={{ color: 'error.main' }} id='stepper-linear-blind-amount'>
                                  Campo requerido
                                </FormHelperText>
                              )}
                        </FormControl>
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <FormControl error={Boolean(manualOverrideErrors['controller-side'])}>
                            <FormLabel>Lado de mando</FormLabel>
                                <Controller
                                  name='controller-side'
                                  control={manualOverrideControl}
                                  rules={{ required: true }}
                                  render={({ field }) => (
                                <RadioGroup row {...field} aria-label='controller-side' name='controller-side'>
                                <FormControlLabel
                                value='Izquierdo'
                                label='izquierdo'
                                sx={manualOverrideErrors['controller-side'] ? { color: 'error.main' } : null}
                                control={<Radio sx={manualOverrideErrors['controller-side'] ? { color: 'error.main' } : null} />}
                                />
                            <FormControlLabel
                                value='Derecho'
                                label='Derecho'
                                sx={manualOverrideErrors['controller-side'] ? { color: 'error.main' } : null}
                                control={<Radio sx={manualOverrideErrors['controller-side'] ? { color: 'error.main' } : null} />}
                                />
                                </RadioGroup>
                                )}
                                />
                                {manualOverrideErrors['controller-side'] && (
                                  <FormHelperText sx={{ color: 'error.main' }} id='controller-side'>
                                    Campo requerido
                                  </FormHelperText>
                                )}
                        </FormControl>
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <FormControl error={Boolean(manualOverrideErrors.fall)}>
                            <FormLabel>Caida</FormLabel>
                              <Controller
                                name='fall'
                                control={manualOverrideControl}
                                rules={{ required: true }}
                                render={({ field }) => (
                              <RadioGroup row {...field} aria-label='fall' name='fall'>
                              <FormControlLabel
                              value='Frontal'
                              label='Frontal'
                              sx={manualOverrideErrors.fall ? { color: 'error.main' } : null}
                              control={<Radio sx={manualOverrideErrors.fall ? { color: 'error.main' } : null} />}
                              />
                            <FormControlLabel
                                value='Trasera'
                                label='Trasera'
                                sx={manualOverrideErrors.fall ? { color: 'error.main' } : null}
                                control={<Radio sx={manualOverrideErrors.fall ? { color: 'error.main' } : null} />}
                                />
                              </RadioGroup>
                              )}
                              />
                              {manualOverrideErrors.fall && (
                                <FormHelperText sx={{ color: 'error.main' }} id='fall'>
                                  Campo requerido
                                </FormHelperText>
                              )}
                        </FormControl>
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <FormControl error={Boolean(manualOverrideErrors.support)}>
                          <FormLabel>Soporte</FormLabel>
                            <Controller
                              name='support'
                              control={manualOverrideControl}
                              rules={{ required: true }}
                              render={({ field }) => (
                            <RadioGroup row {...field} aria-label='support' name='support'>
                            <FormControlLabel
                            value='Techo'
                            label='Techo'
                            sx={manualOverrideErrors.support ? { color: 'error.main' } : null}
                            control={<Radio sx={manualOverrideErrors.support ? { color: 'error.main' } : null} />}
                            />
                            <FormControlLabel
                            value='Pared'
                            label='Pared'
                            sx={manualOverrideErrors.support ? { color: 'error.main' } : null}
                            control={<Radio sx={manualOverrideErrors.support ? { color: 'error.main' } : null} />}
                            />
                          </RadioGroup>
                          )}
                          />
                          {manualOverrideErrors.support && (
                            <FormHelperText sx={{ color: 'error.main' }} id='support'>
                              Campo requerido
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                 

                      <Grid item xs={12} sm={6}>
                          <FormControl fullWidth>
                            <Controller
                            name='ride-height-nigth'
                            control={manualOverrideControl}
                            rules={{ required: true }}
                            render={({ field: { value, onChange } }) => (
                          <TextField
                            value={value}
                            label='Altura de mando noche:'
                            onChange={onChange}
                            error={Boolean(manualOverrideErrors['ride-height-nigth'])}
                            placeholder='0'
                            aria-describedby='ride-height-nigth'
                          />
                          )}
                          />
                          {manualOverrideErrors['ride-height-nigth'] && (
                            <FormHelperText sx={{ color: 'error.main' }} id='ride-height-nigth'>
                              Campo requerido
                            </FormHelperText>
                          )}
                        </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <FormControl error={Boolean(manualOverrideErrors.fall)}>
                        <FormLabel>Caida de noche:</FormLabel>
                          <Controller
                            name='fall-nigth'
                            control={manualOverrideControl}
                            rules={{ required: true }}
                            render={({ field }) => (
                          <RadioGroup row {...field} aria-label='fall-nigth' name='fall-nigth'>
                          <FormControlLabel
                          value='Frontal'
                          label='Frontal'
                          sx={manualOverrideErrors['fall-nigth'] ? { color: 'error.main' } : null}
                          control={<Radio sx={manualOverrideErrors['fall-nigth'] ? { color: 'error.main' } : null} />}
                          />
                          <FormControlLabel
                          value='Trasera'
                          label='Trasera'
                          sx={manualOverrideErrors['fall-nigth'] ? { color: 'error.main' } : null}
                          control={<Radio sx={manualOverrideErrors['fall-nigth'] ? { color: 'error.main' } : null} />}
                          />
                        </RadioGroup>
                        )}
                        />
                        {manualOverrideErrors['fall-nigth'] && (
                          <FormHelperText sx={{ color: 'error.main' }} id='fall'>
                            Campo requerido
                          </FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                </Grid>
                </form>
              )

              else if(state == 'motorizada')

              return(
                <form key={1} onSubmit={onSubmit}>
                <Grid container spacing={6}>
                  <Grid item xs={12}>
                        <Grid item xs={12} sm={6}>
                          <FormControl>
                          <FormLabel>Accionamiento</FormLabel>
                         
                          <RadioGroup row  aria-label='control' name='control'   onChange={handleOnChange}>
                            <FormControlLabel
                            value='manual'
                            control={<Radio />} 
                            label='Manual'
                            />
                            <FormControlLabel
                              value='motorizada'
                              control={<Radio />} 
                              label='Motorizado'
                            />
                          </RadioGroup>
                    </FormControl>
                  </Grid>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel
                      id='motor'
                      error={Boolean(motorOverrideErrors.motor)}
                       htmlFor='motor'
                    >
                    Motor:
                    </InputLabel>
                    <Controller
                    name='motor'
                    control={motorOverrideControl}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                    <Select
                      value={value}
                      label='Motor'
                      onChange={onChange}
                      error={Boolean(motorOverrideErrors.motor)}
                      labelId='motor'
                      aria-describedby='motor'
                    >
                      <MenuItem value='Avant'>Motor Enrollable 40mm</MenuItem>
                    </Select>
                    )}
                  />
                  {motorOverrideErrors.motor && (
                    <FormHelperText sx={{ color: 'error.main' }} id='motor'>
                      Campo requerido
                    </FormHelperText>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel
                      id='cassette'
                      error={Boolean(motorOverrideErrors.cassette)}
                       htmlFor='cassette'
                    >
                    Cassette:
                    </InputLabel>
                    <Controller
                    name='cassette'
                    control={motorOverrideControl}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                    <Select
                      value={value}
                      label='cassette'
                      onChange={onChange}
                      error={Boolean(motorOverrideErrors.cassette)}
                      labelId='cassette'
                      aria-describedby='cassette'
                    >
                      <MenuItem value='snCassette'>Sin Cassette</MenuItem>
                    </Select>
                    )}
                  />
                  {motorOverrideErrors.cassette && (
                    <FormHelperText sx={{ color: 'error.main' }} id='cassette'>
                      Campo requerido
                    </FormHelperText>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                    <FormControl error={Boolean(motorOverrideErrors['motor-side'])}>
                      <FormLabel>Lado de motor</FormLabel>
                        <Controller
                          name='motor-side'
                          control={motorOverrideControl}
                          rules={{ required: true }}
                          render={({ field }) => (
                        <RadioGroup row {...field} aria-label='controller-side' name='controller-side'>
                        <FormControlLabel
                        value='Izquierdo'
                        label='izquierdo'
                        sx={motorOverrideErrors['motor-side'] ? { color: 'error.main' } : null}
                        control={<Radio sx={motorOverrideErrors['motor-side'] ? { color: 'error.main' } : null} />}
                        />
                        <FormControlLabel
                        value='Derecho'
                        label='Derecho'
                        sx={motorOverrideErrors['motor-side'] ? { color: 'error.main' } : null}
                        control={<Radio sx={motorOverrideErrors['motor-side'] ? { color: 'error.main' } : null} />}
                        />
                      </RadioGroup>
                      )}
                      />
                      {motorOverrideErrors['motor-side'] && (
                        <FormHelperText sx={{ color: 'error.main' }} id='motor-side'>
                          Campo requerido
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <FormControl error={Boolean(manualOverrideErrors.fall)}>
                      <FormLabel>Caida</FormLabel>
                        <Controller
                          name='fall'
                          control={manualOverrideControl}
                          rules={{ required: true }}
                          render={({ field }) => (
                        <RadioGroup row {...field} aria-label='fall' name='fall'>
                        <FormControlLabel
                        value='Frontal'
                        label='Frontal'
                        sx={manualOverrideErrors.fall ? { color: 'error.main' } : null}
                        control={<Radio sx={manualOverrideErrors.fall ? { color: 'error.main' } : null} />}
                        />
                        <FormControlLabel
                        value='Trasera'
                        label='Trasera'
                        sx={manualOverrideErrors.fall ? { color: 'error.main' } : null}
                        control={<Radio sx={manualOverrideErrors.fall ? { color: 'error.main' } : null} />}
                        />
                      </RadioGroup>
                      )}
                      />
                      {manualOverrideErrors.fall && (
                        <FormHelperText sx={{ color: 'error.main' }} id='fall'>
                          Campo requerido
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>

                  <Grid item xs={12}>
                    <FormControl error={Boolean(manualOverrideErrors.support)}>
                      <FormLabel>Soporte</FormLabel>
                        <Controller
                          name='support'
                          control={manualOverrideControl}
                          rules={{ required: true }}
                          render={({ field }) => (
                        <RadioGroup row {...field} aria-label='support' name='support'>
                        <FormControlLabel
                        value='Techo'
                        label='Techo'
                        sx={manualOverrideErrors.support ? { color: 'error.main' } : null}
                        control={<Radio sx={manualOverrideErrors.support ? { color: 'error.main' } : null} />}
                        />
                        <FormControlLabel
                        value='Pared'
                        label='Pared'
                        sx={manualOverrideErrors.support ? { color: 'error.main' } : null}
                        control={<Radio sx={manualOverrideErrors.support ? { color: 'error.main' } : null} />}
                        />
                      </RadioGroup>
                      )}
                      />
                      {manualOverrideErrors.support && (
                        <FormHelperText sx={{ color: 'error.main' }} id='support'>
                          Campo requerido
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} sm={8}>
                  <FormLabel sx={{ display: 'flex', justifyContent: 'center' }}>CONTROLES PARA PRODUCTOS MOTORIZADOS</FormLabel>
                  </Grid>

                  <Grid item xs={12} sm={2}  sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button  color='primary' variant='contained'>
                    <IconButton aria-label="clear">
                      <ClearIcon />
                    </IconButton>
                      Sin Control
                    </Button>
                    </Grid>

                    
                    <Grid item xs={12} sm={2}  sx={{ display: 'flex', justifyContent: 'flex-end'}}>
                    <Button color='primary' variant='contained' onClick={() => {
                        setShow(!show)
                      }}>
                    <AddIcon />
                    Control
                  </Button>
                  </Grid>
                  {show ? (
                      <div></div>
                    ) : (
                      <div> <AddCtrl/></div>
                    )}
                  
              </Grid>
              </form>
              )
  }
      

  export default BlindsDrive