import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup/dist/yup'
import * as yup from 'yup'
import Grid from '@mui/material/Grid'
import FormControl from '@mui/material/FormControl'
import TextField from '@mui/material/TextField'
import FormHelperText from '@mui/material/FormHelperText'
import FormControlLabel from '@mui/material/FormControlLabel'
import InputLabel from '@mui/material/InputLabel'
import Checkbox from '@mui/material/Checkbox'
import Select, { SelectChangeEvent } from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import { useState, ChangeEvent, useContext, SyntheticEvent, Component, JSXElementConstructor, ReactElement, ReactFragment, ReactPortal } from 'react'
import { BlindsContext } from 'src/context/BlindsContext'
import toast from 'react-hot-toast'



interface Blind{
    location : string,
    amount: number,
    'system-duo': boolean,
    knitting : string, //tejido
    model: string,
    color: string,
    with: number,
    heigth: number,
    search: string
  }

  const defaultBlindValues = {
    location : '',
    amount: 0,
    'system-duo': false,
    knitting : '', //tejido
    model: '',
    color: '',
    'model-back':'',
    'color-back':'',
    with: 0,
    heigth: 0,
    search: '',
  }

  const models=[
    'Allegro',
    'Baru',
    'Bryson',
    'Ibiza'
  ]



  const blindShema = yup.object().shape({
    location: yup.string().required(),
    amount: yup.number().required(),
    knitting: yup.string().required(),
    model: yup.array().required(),
    color: yup.array().required(),
    'model-back': yup.string().required(),
    'color-back': yup.string().required(),
    with: yup.number().required(),
    heigth:yup.number().required(),
  })
  
  const BlindsCharacters =() =>{
    
    const[valueoLocation, setValueLocation] = useState('')
    const[valueamount, setValueAmount] = useState(0)
    const[valueHidden, setValueHidden] = useState({checked:true})
    const[valueDuo, setValueDuo] = useState(false)
    const[valueSelectModel, setValueModel] = useState<string[]>([])
    const[valueSelectColor, setValueColor] = useState<string[]>([])
    const[searchKnitting, setSearchKnitting] = useState('')

    const[data, setData]=useState({
      location : '',
      amount: 0,
      'system-duo': false,
      knitting : '', //tejido
      model: [],
      color: [],
      'model-back':[],
      'color-back':[],
      with: 0,
      heigth: 0,
      search: '',
    })
  
  // ** Hook
  const {
    control: blindControl,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: defaultBlindValues,
    mode: 'onChange',
    resolver: yupResolver(blindShema)
  })

  
 const handleChangeSelectModel = (event: SelectChangeEvent<string[]>) =>{
      setValueModel(event.target.value as string[])
    }

    const handleChangeSelectColor = (event: SelectChangeEvent<string[]>) =>{
      setValueColor(event.target.value as string[])
    }

    const handleChangeDuo = (event: ChangeEvent<HTMLInputElement>) =>{
     setValueDuo(event.currentTarget.checked)
     const check = event.currentTarget.checked
      if(check === true){
        setValueHidden(previousState => {
          return { ...previousState, checked: false }
        })
      }else
      {
        setValueHidden(previousState => {
          return { ...previousState, checked: true }
        })
      }
    }

    const onSearchChange = (event: ChangeEvent<HTMLInputElement>)=>{
      setSearchKnitting(event.target.value)
    }

    const onSubmit=(event:SyntheticEvent)=>{
      console.log(setData)
        event.preventDefault();
    }
    const handleChange=(event:ChangeEvent<HTMLInputElement>) =>{

      const { target } = event;
      const { name, value } = target;

      setValueDuo(event.currentTarget.checked)
      const check = event.currentTarget.checked
       if(check === true){
         setValueHidden(previousState => {
           return { ...previousState, checked: false }
         })
       }else
       {
         setValueHidden(previousState => {
           return { ...previousState, checked: true }
         })
       }
      /*
        Este snippet:
        1. Clona el estado actual
        2. Reemplaza solo el valor del
           input que ejecutó el evento
      */
      const newValues = {
        ...data,
        [name]: value,
      };
      // Sincroniza el estado de nuevo
      setData(newValues);
   
    }


    const {colorValue, modelValue}:any = useContext(BlindsContext)
    
 
  return (
    <form  key={0} onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={6}>
        <Grid item xs={12} sm={6}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <Controller
                  name='location'
                  control={blindControl}
                  rules={{ required: true }}
                  render={({ field: {value, onChange} }) => (
                  <TextField
                    value={data.location}
                    label='Ubicación:'
                    onChange={handleChange}
                    placeholder='Sala'
                    error={Boolean(errors.location)}
                    aria-describedby='locationBlind'
                  />
                  )}
                />
                {errors.location && (
                  <FormHelperText sx={{ color: 'error.main' }} id='locationBlind'>
                   Campo Requerido
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>
          </Grid>

           <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <Controller
                name='amount'
                control={blindControl}
                rules={{ required: true }}
                render={ ({field: { value} }) => (
                  <TextField
                    type='number'
                    value={data.amount}
                    label='Cantidad:'
                    onChange={handleChange}
                    error={Boolean(errors.amount)}
                    placeholder='0'
                    aria-describedby='amount'
                  />
                  )}
                />
            
              {errors.amount && (
                <FormHelperText sx={{ color: 'error.main' }} id='amount'>
                  Campo requerido
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <FormControl>
              <Controller
               name='system-duo'
               control={blindControl}
               rules={{required: true}}
               render={({field:{value} }) => (
                 <FormControlLabel
                    label='Systema Duo'
                    sx={errors['system-duo'] ? { color: 'error.main' } : null}
                    control={
                      <Checkbox
                        checked={valueDuo}
                        value={data['system-duo']}
                        onChange={handleChange}
                        name='systemDuo'
                        sx={errors['system-duo'] ? { color: 'error.main' } : null}
                      />
                    }
                  />
                )}
              />
              {errors['system-duo'] && (
              <FormHelperText sx={{ color: 'error.main' }} id='duo'>
                Campo requerido
              </FormHelperText>
            )}
            </FormControl>
          </Grid>

          <Grid item xs={12}>
          <FormControl fullWidth>
              <Controller
                name='search'
                control={blindControl}
                rules={{ required: true }}
                render={({ field: { value:searchKnitting, onChange:onSearchChange } }) => (
                  <TextField
                    value={data.knitting}
                    label='Buscar Tejido:'
                    onChange={handleChange}
                    error={Boolean(errors.search)}
                    placeholder='Buscar Tejido'
                    aria-describedby='search'
                  />
                )}
                
              />
              {errors.search && (
                <FormHelperText sx={{ color: 'error.main' }} id='search'>
                  Campo requerido
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel
                id='model'
                error={Boolean(errors.model)}
                htmlFor='model'
              >
                Modelo
              </InputLabel>
                <Select
                  value={data.model}
                  label='Modelo'
                  onChange={handleChangeSelectModel}
                  error={Boolean(errors.model)}
                  labelId='modelo'
                  aria-describedby='modelo'
                >{modelValue.map((model: ReactElement<string>) =>(
                  <MenuItem key={model?.toLocaleString()} value={model?.toLocaleString()}>
                    {model?.toLocaleString()}
                  </MenuItem>
                ))}
                  
                </Select>
              
              {errors.model && (
                <FormHelperText sx={{ color: 'error.main' }} id='model'>
                  Campo requerido
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel
                id='validation-basic-select'
                error={Boolean(errors.color)}
                htmlFor='validation-basic-select'
              >
                Color
              </InputLabel>
              
                <Select
                  value={data.color}
                  label='Color'
                  onChange={handleChangeSelectColor}
                  error={Boolean(errors.color)}
                  labelId='color'
                  aria-describedby='color'
                >{colorValue.map((color: ReactElement<string>) =>(
                  <MenuItem key={color?.toLocaleString()} value={color?.toLocaleString()}>
                    {color?.toLocaleString()}
                  </MenuItem>
                ))}
                </Select>
             
              {errors.color && (
                <FormHelperText sx={{ color: 'error.main' }} id='color'>
                  Campo requerido
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6} hidden={valueHidden.checked}>
            <FormControl fullWidth>
              <InputLabel
                id='modelBack'
                error={Boolean(errors['model-back'])}
                htmlFor='modelBack'
              >
                Modelo Back
              </InputLabel>
                <Select
                  value={data['model-back']}
                  label='modelBack'
                  onChange={handleChangeSelectModel}
                  error={Boolean(errors.model)}
                  labelId='modelback'
                  aria-describedby='modelback'
                >{modelValue.map((model: ReactElement<string>) =>(
                  <MenuItem key={model?.toLocaleString()} value={model?.toLocaleString()}>
                    {model?.toLocaleString()}
                  </MenuItem>
                ))}                  
                </Select>
              
              {errors['model-back'] && (
                <FormHelperText sx={{ color: 'error.main' }} id='modelback'>
                  Campo requerido
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6} hidden={valueHidden.checked}>
            <FormControl fullWidth>
              <InputLabel
                id='colorBack'
                error={Boolean(errors.color)}
                htmlFor='colorBack'
              >
                Color Back
              </InputLabel>
              
                <Select
                  value={data['color-back']}
                  label='colorBack'
                  onChange={handleChangeSelectColor}
                  error={Boolean(errors['color-back'])}
                  labelId='colorBack'
                  aria-describedby='colorBack'
                >{colorValue.map((color: ReactElement<string>) =>(
                  <MenuItem key={color?.toLocaleString()} value={color?.toLocaleString()}>
                    {color?.toLocaleString()}
                  </MenuItem>
                ))}
                </Select>
             
              {errors['color-back'] && (
                <FormHelperText sx={{ color: 'error.main' }} id='colorBack'>
                  Campo requerido
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <Controller
                name='with'
                control={blindControl}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <TextField
                    value={data.with}
                    label='With:'
                    onChange={handleChange}
                    error={Boolean(errors.with)}
                    placeholder='0'
                    aria-describedby='with'
                  />
                )}
              />
              {errors.with && (
                <FormHelperText sx={{ color: 'error.main' }} id='with'>
                  Campo requerido
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <Controller
                name='heigth'
                control={blindControl}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <TextField
                    value={data.heigth}
                    label='Heigth:'
                    onChange={handleChange}
                    error={Boolean(errors.heigth)}
                    placeholder='0'
                    aria-describedby='heigth'
                  />
                )}
              />
              {errors.heigth && (
                <FormHelperText sx={{ color: 'error.main' }} id='heigth'>
                  Campo requerido
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
          
            <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Button size='large' variant='outlined' color='secondary' disabled>
                Anterior
              </Button>
              <Button size='large' type='submit' variant='contained'>
                Siguiente
              </Button>
            </Grid>
        </Grid> 
      </form>
    )
    
  }

  export default BlindsCharacters


