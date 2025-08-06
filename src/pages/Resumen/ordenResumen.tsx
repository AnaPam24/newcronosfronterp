// ** MUI Imports
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import TextField from '@mui/material/TextField'
import CardHeader from '@mui/material/CardHeader'
import FormControl from '@mui/material/FormControl'
import CardContent from '@mui/material/CardContent'
import { DataGrid, GridRowId } from '@mui/x-data-grid'
import Divider from '@mui/material/Divider'
// ** Next Import
import Link from 'next/link'
// ** Styled Components

import { BoxProps, Button, Dialog, DialogActions, DialogContent, Fade, FadeProps, FormControlLabel, IconButton,InputLabel,MenuItem,styled, Tooltip, Typography } from '@mui/material'
import { forwardRef, ReactElement, Ref, useState } from 'react'
import { Close, DeleteOutline, PencilOutline} from 'mdi-material-ui'
import Select, { SelectChangeEvent } from '@mui/material/Select'
import Box from '@mui/material/Box'
import { ResumenDataType } from 'src/context/typesBlinds'
import TableHeader from 'src/views/pages/blindsConfiguration/TableHeader'
import { left} from '@popperjs/core'
import Switch from '@mui/material/Switch'
import Chip from '@mui/material/Chip'


export type DateType = Date | null | undefined

interface CellType {
  row: ResumenDataType
}

export const rowsdata = [
  {
    id: 1,
    type_conexion: "independiente",
    amount: 1,
    with: '2m',
    height: '2m',
    knitting: 'Brent 0-005-22-00100 White',
    operation: 'manual',
    'controller-side': 'izquierdo',
    fall: 'trasera',
    support: 'pared',
    type_casssette:'flat',
    size_casssette:100,
    tube:'38mm'
  }
]

const columnsdefault = [
{
  flex: 0,
  field: 'id',
  minWidth: 80,
  headerName: 'ID',
  renderCell: ({ row }: CellType) => <Typography variant='body2'>{`${row.id || 0}`}</Typography>
  
},
{
  flex: 0.1,
  minWidth: 80,
  field: 'type_conexion',
  headerName: 'Conexion',
  renderCell: ({ row }: CellType) => <Typography variant='body2'>{`${row.type_conexion || 0}`}</Typography>
},
{
  flex: 0,
  minWidth: 80,
  field: 'amount',
  headerName: 'Cantidad',
  renderCell: ({ row }: CellType) => <Typography variant='body2'>{`${row.amount || 0}`}</Typography>
},
{
  flex: 0,
  minWidth: 80,
  field: 'with',
  headerName: 'Ancho',
  renderCell: ({ row }: CellType) => <Typography variant='body2'>{`${row.with || 0}`}</Typography>
},
{
  flex: 0,
  minWidth: 80,
  field: 'height',
  headerName: 'Alto',
  renderCell: ({ row }: CellType) => <Typography variant='body2'>{`${row.height || 0}`}</Typography>
},
{
  flex: 0.1,
  field: 'knitting',
  minWidth: 80,
  headerName: 'tejido',
  renderCell: ({ row }: CellType) => <Typography variant='body2'>{`${row.knitting || 0}`}</Typography>
},
{
  flex: 0.1,
  field: 'operation',
  minWidth: 80,
  headerName: 'operation',
  renderCell: ({ row }: CellType) => <Typography variant='body2'>{`${row.operation || 0}`}</Typography>
},
{
  flex: 0.1,
  field: 'controller-side',
  minWidth: 80,
  headerName: 'L.mando',
  renderCell: ({ row }: CellType) => <Typography variant='body2'>{`${row['controller-side'] || 0}`}</Typography>
},
{
  flex: 0.1,
  field: 'fall',
  minWidth: 80,
  headerName: 'caída',
  renderCell: ({ row }: CellType) => <Typography variant='body2'>{`${row.fall || 0}`}</Typography>
},
{
  flex: 0.1,
  field: 'support',
  minWidth: 80,
  headerName: 'soporte',
  renderCell: ({ row }: CellType) => <Typography variant='body2'>{`${row.support || 0}`}</Typography>
},
{
  flex: 0.1,
  field: 'type_casssette',
  minWidth: 80,
  headerName: 'T.Cassette',
  renderCell: ({ row }: CellType) => <Typography variant='body2'>{`${row['type-casssette'] || 0}`}</Typography>
},
{
  flex: 0.1,
  field: 'size_casssette',
  minWidth: 80,
  headerName: 'Tamaño Cassette',
  renderCell: ({ row }: CellType) => <Typography variant='body2'>{`${row['size-casssette'] || 0}`}</Typography>
},
{
  flex: 0.1,
  field: 'tube',
  minWidth: 80,
  headerName: 'tubo',
  renderCell: ({ row }: CellType) => <Typography variant='body2'>{`${row.tube || 0}`}</Typography>
}
]

const columns = [
  ...columnsdefault,
  {
    flex: 0.1,
    minWidth: 130,
    sortable: false,
    field: 'actions',
    headerName: 'Actions',
    renderCell: ({ row }: CellType) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Borrar'>
          <IconButton size='small' sx={{ mr: 0.5 }}>
            <DeleteOutline />
          </IconButton>
        </Tooltip>
        <Tooltip title='Editar'>
          <Box>
            <Link href={{pathname:'/dialogs/DialogEditBlindInfo/'}} passHref>
              <IconButton size='small' component='a' sx={{ textDecoration: 'none', mr: 0.5 }}>
                <PencilOutline />
              </IconButton>
              </Link>
          </Box>
        </Tooltip>
      </Box>
    )
  }
]

const columnsComponentsdefault = [
  {
    flex: 0,
    field: 'id',
    minWidth: 80,
    headerName: 'ID'
  },
  {
    flex: 0,
    field: 'code',
    minWidth: 80,
    headerName: 'Código'
  },
  {
    flex: 0.1,
    minWidth: 80,
    field: 'name',
    headerName: 'Nombre'
  },
  {
    flex: 0,
    minWidth: 80,
    field: 'amount',
    headerName: 'Cant.'
  },
  {
    flex: 0,
    minWidth: 80,
    field: 'disp',
    headerName: 'Disp.'
  },
  {
    flex: 0.1,
    field: 'u',
    minWidth: 80,
    headerName: '$ U.'
  },
  {
    flex: 0.1,
    field: 'st',
    minWidth: 80,
    headerName: '$ ST.'
  }
  ]
  
  const Transition = forwardRef(function Transition(
  props: FadeProps & { children?: ReactElement<any, any> },
  ref: Ref<unknown>
) {
  return <Fade ref={ref} {...props} />
})
 
  const [show, setShow] = useState<boolean>(false)

  const columnsComponents = [
    ...columnsComponentsdefault,
    {
      flex: 0.1,
      minWidth: 130,
      sortable: false,
      field: 'actions',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Borrar'>
          <IconButton size='small' sx={{ mr: 0.5 }}>
            <DeleteOutline />
          </IconButton>
        </Tooltip>
        <Tooltip title='Editar'>
          <Box>
              <IconButton size='small' component='a' sx={{ textDecoration: 'none', mr: 0.5 }} onClick={() => setShow(false)}>
                <PencilOutline />
              </IconButton>
              <Dialog
        fullWidth
        open={show}
        maxWidth='md'
        scroll='body'
        onClose={() => setShow(true)}
        TransitionComponent={Transition}
        onBackdropClick={() => setShow(true)}
      >
        <DialogContent sx={{ pb: 6, px: { xs: 8, sm: 15 }, pt: { xs: 8, sm: 12.5 }, position: 'relative' }}>
          <IconButton
            size='small'
            onClick={() => setShow(true)}
            sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          >
            <Close />
          </IconButton>
          <Box sx={{ mb: 8, textAlign: 'center' }}>
            <Typography variant='h5' sx={{ mb: 3, lineHeight: '2rem' }}>
              Edit User Information
            </Typography>
            <Typography variant='body2'>Updating user details will receive a privacy audit.</Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ pb: { xs: 8, sm: 12.5 }, justifyContent: 'center' }}>
          <Button variant='contained' sx={{ mr: 2 }} onClick={() => setShow(true)}>
            Submit
          </Button>
          <Button variant='outlined' color='secondary' onClick={() => setShow(true)}>
            Discard
          </Button>
            </DialogActions>
           </Dialog>
          </Box>
        </Tooltip>
      </Box>
      )
    }
  ]
  export const rowsComponent = [
    {
      id:0,
      code:'',
      name:'',
      amount:0,
      disp:'',
      u:0,
      st:0
    }
  ]

  const CalcWrapper = styled(Box)<BoxProps>(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    '&:not(:last-of-type)': {
      marginBottom: theme.spacing(2)
    }
  }))

  

const OrdenResumen=()=>{
     // ** State
  const [dates, setDates] = useState<Date[]>([])
  const [value, setValue] = useState<string>('')
  const [pageSize, setPageSize] = useState<number>(10)
  const [statusValue, setStatusValue] = useState<string>('')
  const [endDateRange, setEndDateRange] = useState<DateType>(null)
  const [selectedRows, setSelectedRows] = useState<GridRowId[]>([])
  const [startDateRange, setStartDateRange] = useState<DateType>(new Date())


  const handleStatusValue = (event: SelectChangeEvent) => {
    setStatusValue(event.target.value)
  }

  const handleOnChangeRange = (dates: any) => {
    const [start, end] = dates
    if (start !== null && end !== null) {
      setDates(dates)
    }
    setStartDateRange(start)
    setEndDateRange(end)
  }

  const handleFilter = (val: string) => {
    setValue(val)
  }

return (
<Grid container spacing={6}>
      <Grid item xs={12}>
        <Card>
          <CardHeader title='Orden-Resumen' subheader='Home Depot 8746 San Jerónimo' />
          <CardContent>
            <Grid container spacing={6}>
              <Grid item xs={12} sm={4}>
                <FormControl fullWidth>
                  <TextField
                    fullWidth
                    value={statusValue}
                    sx={{ mr: 4, mb: 2 }}
                    label='orden de compra'
                    placeholder='ej.00001'
                    onChange={handleStatusValue}
                    labelId='ordenCompra'
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={4}>
              <FormControl fullWidth>
              <TextField
                    fullWidth
                    value={statusValue}
                    sx={{ mr: 4, mb: 2 }}
                    label='obra'
                    onChange={handleStatusValue}
                    labelId='obra'
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={4}>
              <FormControl fullWidth>
              <TextField
                    fullWidth
                    value={statusValue}
                    sx={{ mr: 4, mb: 2 }}
                    label='observaciones'
                    onChange={handleStatusValue}
                    labelId='observaciones'
                  />
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Card>
        <CardHeader title='Partidas'/>
          <TableHeader value={value} selectedRows={selectedRows} handleFilter={handleFilter} />
          <DataGrid
            autoHeight
            pagination
            rows={rowsdata}
            columns={columns}
            checkboxSelection
            disableSelectionOnClick
            pageSize={Number(pageSize)}
            rowsPerPageOptions={[10, 25, 50]}
            sx={{ '& .MuiDataGrid-columnHeaders': { borderRadius: 0 } }}
            onSelectionModelChange={rows => setSelectedRows(rows)}
            onPageSizeChange={newPageSize => setPageSize(newPageSize)}
          />
        </Card>
      </Grid>

      <Grid item xs={12}>
        <Card>
        <CardHeader title='Componentes'/>

          <DataGrid
            autoHeight
            pagination
            rows={rowsComponent}
            columns={columnsComponents}
            checkboxSelection
            disableSelectionOnClick
            pageSize={Number(pageSize)}
            rowsPerPageOptions={[10, 25, 50]}
            sx={{ '& .MuiDataGrid-columnHeaders': { borderRadius: 0 } }}
            onSelectionModelChange={rows => setSelectedRows(rows)}
            onPageSizeChange={newPageSize => setPageSize(newPageSize)}
          />
        </Card>
      </Grid>
     
      <Grid item xs={12} alignItems={left}>
      <Card>
      <CardContent sx={{ pt: 8,}}>
            <Grid container >
              <Grid item xs={6} md={8} sx={{ mb: { sm: 0, xs: 4 }, order: { sm: 2, xs: 1 } }}>
                <CalcWrapper>
                  <Typography variant='body2'>Subtotal:</Typography>
                  <Typography variant='body2' sx={{ color: 'text.primary', letterSpacing: '.25px', fontWeight: 600 }}>
                  $711.21
                  </Typography>
                </CalcWrapper>
                <CalcWrapper>
                  <Typography variant='body2'>IVA:</Typography>
                  <Typography variant='body2' sx={{ color: 'text.primary', letterSpacing: '.25px', fontWeight: 600 }}>
                  $113.79
                  </Typography>
                </CalcWrapper>
                <Divider sx={{ mt: 5, mb: 3 }} />
                <CalcWrapper>
                  <Typography variant='body2'>Total:</Typography>
                  <Typography variant='body2' sx={{ color: 'text.primary', letterSpacing: '.25px', fontWeight: 600 }}>
                    $825
                  </Typography>
                </CalcWrapper>
              </Grid>
            </Grid>
          </CardContent>
          </Card>
          </Grid>
          <Grid item xs={12}>
          <Link passHref href='/login'>
            <Button sx={{ mr: 4, mb: 2 }} color='error' variant='outlined'>
                Cancelar
            </Button>
          </Link>
          <Link passHref href='/ordenes/ordenesList'>
            <Button sx={{ mr: 4, mb: 2 }} color='info' variant='outlined'>
              Cotización
            </Button>
          </Link>
          </Grid>
    </Grid>
  )
}
export default OrdenResumen



