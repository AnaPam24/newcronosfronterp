
import Grid from '@mui/material/Grid'
import FormControl from '@mui/material/FormControl'
import TextField from '@mui/material/TextField'
import FormHelperText from '@mui/material/FormHelperText'
import InputLabel from '@mui/material/InputLabel'
import Select, { SelectChangeEvent } from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import IconButton from '@mui/material/IconButton'
import DeleteIcon from '@mui/icons-material/Delete'
import { ChangeEvent,Fragment, MouseEvent, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup/dist/yup'
import * as yup from 'yup'

const defaultCtrlValues ={
    'ctrl-brand': '',
    'ctrl-description': '',
    'ctrl-amount': 0
  }

  const CtrlShema = yup.object().shape({
    'ctrl-brand': yup.string().required(),
    'ctrl-description': yup.string().required(),
    'ctrl-amount': yup.number().required()
  })

const brandsCtrl=[
    'Elige',
    'AVANT',
    'GAPOSA'
  ]

  const descCtrl=[
    'Elige',
    'CONTROL REMOTO 1 CANAL A',
    'CONTROL REMOTO 5 CANALES A',
    'CONTROL REMOTO 15 CANALES'
  ]

const AddCtrl=()=>{

    const[valueSelectBrandCtrl, setValueBrandCtrl] = useState<string[]>([])
    const[valueSelectDesCtrl, setValueDesCtrl] = useState<string[]>([])

    const {
        reset: motorCtrlReset,
        control: CtrlControl,
        handleSubmit: handleCtrlSubmit,
        formState: { errors: CtrlErrors }
        } = useForm({
        defaultValues: defaultCtrlValues,
        resolver: yupResolver(CtrlShema)
        })

        const handleChangeSelectBrandCtrl = (event: SelectChangeEvent<string[]>) =>{
            setValueBrandCtrl(event.target.value as string[])
          }
      
          const handleChangeDesCtrl = (event: SelectChangeEvent<string[]>) =>{
            setValueDesCtrl(event.target.value as string[])
          }

return(
    <Grid container spacing={12}>
             <Grid item xs={12} sm={2}>
                    <IconButton aria-label="delete">
                      <DeleteIcon />
                    </IconButton>
                    </Grid>
                    <Grid item xs={12} sm={2}>
                        <FormControl fullWidth>
                          <InputLabel
                            id='ctrl-brand'
                            error={Boolean(CtrlErrors['ctrl-brand'])}
                            htmlFor='ctrl-brand'
                          >
                           Marca
                          </InputLabel>
                          <Controller
                            name='ctrl-brand'
                            control={CtrlControl}
                            rules={{ required: true }}
                            render={({ field: { value, onChange } }) => (
                            <Select
                              value={valueSelectBrandCtrl}
                              label='Marca'
                              onChange={handleChangeSelectBrandCtrl}
                              error={Boolean(CtrlErrors['ctrl-brand'])}
                              labelId='marca'
                              aria-describedby='marca'
                            >{brandsCtrl.map(brand =>(
                              <MenuItem key={brand} value={brand}>
                                {brand}
                              </MenuItem>
                            ))}
                            </Select>
                            )}
                          />
                          {CtrlErrors['ctrl-brand'] && (
                            <FormHelperText sx={{ color: 'error.main' }} id='ctrl-brand'>
                              Campo requerido
                            </FormHelperText>
                          )}
                       </FormControl>
                    </Grid>
                    
                    <Grid item xs={12} sm={5}>
                    <FormControl fullWidth>
                          <InputLabel
                            id='ctrl-description'
                            error={Boolean(CtrlErrors['ctrl-description'])}
                            htmlFor='ctrl-description'
                          >
                           Descripción
                          </InputLabel>
                          <Controller
                            name='ctrl-description'
                            control={CtrlControl}
                            rules={{ required: true }}
                            render={({ field: { value, onChange } }) => (
                            <Select
                              value={valueSelectDesCtrl}
                              label='Descripcion'
                              onChange={handleChangeDesCtrl}
                              error={Boolean(CtrlErrors['ctrl-description'])}
                              labelId='descripcion'
                              aria-describedby='descripcion'
                            >{descCtrl.map(desc =>(
                              <MenuItem key={desc} value={desc}>
                                {desc}
                              </MenuItem>
                            ))}
                            </Select>
                            )}
                          />
                          {CtrlErrors['ctrl-description'] && (
                            <FormHelperText sx={{ color: 'error.main' }} id='ctrl-brand'>
                              Campo requerido
                            </FormHelperText>
                          )}
                       </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={3}>
                      <FormControl fullWidth>
                        <Controller
                          name='ctrl-amount'
                          control={CtrlControl}
                          rules={{ required: true }}
                          render={({ field: { value, onChange } }) => (
                            <TextField
                              value={value}
                              label='Cantidad:'
                              onChange={onChange}
                              error={Boolean(CtrlErrors['ctrl-amount'])}
                              placeholder='0'
                              aria-describedby='ctrl-amount'
                            />
                          )}
                        />
                        {CtrlErrors['ctrl-amount'] && (
                          <FormHelperText sx={{ color: 'error.main' }} id='ctrl-amount'>
                            Campo requerido
                          </FormHelperText>
                        )}
                      </FormControl>  
                    </Grid>
                    
                </Grid>
)
}
export default AddCtrl
