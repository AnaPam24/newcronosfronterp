import React from 'react'
// ** MUI Imports
import Card from '@mui/material/Card'
import { DataGrid } from '@mui/x-data-grid'
import CardHeader from '@mui/material/CardHeader'
import {Box, Divider,FormControlLabel,InputLabel, Radio, RadioGroup,TextField} from '@mui/material'
import Grid from '@mui/material/Grid';



export const rows = [
    {
      id: 1,
      'date-orden': "2022-09-08 13:55:04",
      gap: 'c1220908135504',
      'orden-compra': '',
      obra: '',
      state: 'N/A',
      'product-end': 1,
      componente: 0,
      embarque: 'Prox'
    },
    {
        id: 2,
        'date-orden': "2022-09-08 13:55:04",
        gap: 'c1220908135505',
        'orden-compra': '',
        obra: '',
        state: 'N/A',
        'product-end': 1,
        componente: 0,
        embarque: 'Prox'
      },
      {
        id: 3,
        'date-orden': "2022-09-08 13:55:04",
        gap: 'o1220908135505',
        'orden-compra': '',
        obra: '',
        state: 'N/A',
        'product-end': 1,
        componente: 0,
        embarque: 'Prox'
      }
]

const columns = [
  {
    flex: 0,
    field: 'id',
    minWidth: 80,
    headerName: 'ID'
  },
  {
    flex: 0.1,
    minWidth: 80,
    field: 'date-orden',
    headerName: 'Fecha'
  },
  {
    flex: 0,
    minWidth: 80,
    field: 'gap',
    headerName: 'GAP'
  },
  {
    flex: 0,
    minWidth: 80,
    field: 'orden-compra',
    headerName: 'O.Compra'
  },
  {
    flex: 0,
    minWidth: 80,
    field: 'obra',
    headerName: 'Obra'
  },
  {
    flex: 0.1,
    field: 'state',
    minWidth: 80,
    headerName: 'Estatus'
  },
  {
    flex: 0.1,
    field: 'product-end',
    minWidth: 80,
    headerName: 'P.Term'
  },
  {
    flex: 0.1,
    field: 'componente',
    minWidth: 80,
    headerName: 'Comp.'
  },
  {
    flex: 0.1,
    field: 'embarque',
    minWidth: 80,
    headerName: 'Embarque'
  }
]

const params=rows.map((option) => option.gap)
console.log(...params)

const ordenesList = () => {

  const [state, setState] = React.useState({
    gilad: true,
    jason: false,
    antoine: false,
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setState({
      ...state,
      [event.target.name]: event.target.checked,
    });
  };

  const { gilad, jason, antoine } = state;
  const error = [gilad, jason, antoine].filter((v) => v).length !== 2;
  
  return (
        <Card>
          <CardHeader title='Ordenes'/>
          <InputLabel>Administra tus pedidos además de asociar la ficha de depósito en caso de que aplique.</InputLabel>
          <Divider></Divider>
          <Box>
          <InputLabel>Fecha:</InputLabel>
         
          <Grid sx={{ display: 'flex' }}>
              <RadioGroup row aria-label='colored' name='colored' defaultValue='latest-month'>
                <FormControlLabel value='latest-month' control={<Radio />} label='Último mes' />
                <FormControlLabel value='latest-two-month' control={<Radio/>} label='Últimos dos meses' />
                <FormControlLabel value='personalized' label='Personalizada' control={<Radio/>} />
                <FormControlLabel value='lastes-twenty-days' label='Últimos 20 días' control={<Radio/>} />
              </RadioGroup>
              </Grid>

          <Grid sx={{ display: 'flex' }}>
              <RadioGroup row aria-label='colored' name='colored' defaultValue='orders-quotes'>
                <FormControlLabel value='orders-quotes' control={<Radio />} label='Pedidos y cotizaciones' />
                <FormControlLabel value='orders' control={<Radio/>} label='Pedidos' />
                <FormControlLabel value='quotes' label='Cotizaciones' control={<Radio/>} />
              </RadioGroup>
              </Grid>
          </Box>

          <Grid sx={{ height: 500 }}>
          <TextField
                id="filled-search"
                label="Search field"
                InputProps={{
                    ...params,
                    type: 'search',
                    }}
                variant="filled"
                /> 
             <Divider></Divider>
            <DataGrid columns={columns} rows={rows} />
          </Grid>
        </Card>
      )
}
export default ordenesList
