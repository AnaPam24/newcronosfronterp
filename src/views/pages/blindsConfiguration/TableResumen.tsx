// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import { DataGrid } from '@mui/x-data-grid'
import CardHeader from '@mui/material/CardHeader'


export const rows = [
    {
      id: 1,
      type_conexion: "independiente",
      cantidad: 1,
      ancho: '2m',
      alto: '2m',
      tejido: 'Brent 0-005-22-00100 White',
      operation: 'manual',
      lado_mando: 'izquierdo',
      caida: 'trasera',
      soporte: 'pared',
      tipo_casssette:'flat',
      tamaño_casssette:100,
      tubo:'38mm'
    },
    {
      id: 7,
      avatar: '',
      full_name: 'Eileen Diehn',
      post: 'Environmental Specialist',
      email: 'ediehn6@163.com',
      city: 'Lampuyang',
      start_date: '10/15/2017',
      salary: 18991.67,
      age: '59',
      experience: '9 Years',
      status: 3
    },
    {
      id: 11,
      avatar: '',
      full_name: 'De Falloon',
      post: 'Sales Representative',
      email: 'dfalloona@ifeng.com',
      city: 'Colima',
      start_date: '06/12/2018',
      salary: 19252.12,
      age: '30',
      experience: '0 Year',
      status: 4
    }]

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
    field: 'type_conexion',
    headerName: 'Conexion'
  },
  {
    flex: 0,
    minWidth: 80,
    field: 'cantidad',
    headerName: 'Cantidad'
  },
  {
    flex: 0,
    minWidth: 80,
    field: 'ancho',
    headerName: 'Ancho'
  },
  {
    flex: 0,
    minWidth: 80,
    field: 'alto',
    headerName: 'Alto'
  },
  {
    flex: 0.1,
    field: 'tejido',
    minWidth: 80,
    headerName: 'tejido'
  },
  {
    flex: 0.1,
    field: 'operation',
    minWidth: 80,
    headerName: 'operation'
  },
  {
    flex: 0.1,
    field: 'lado_mando',
    minWidth: 80,
    headerName: 'L.mando'
  },
  {
    flex: 0.1,
    field: 'caida',
    minWidth: 80,
    headerName: 'caída'
  },
  {
    flex: 0.1,
    field: 'soporte',
    minWidth: 80,
    headerName: 'soporte'
  },
  {
    flex: 0.1,
    field: 'tipo_casssette',
    minWidth: 80,
    headerName: 'T.Cassette'
  },
  {
    flex: 0.1,
    field: 'tamaño_casssette',
    minWidth: 80,
    headerName: 'Tamaño Cassette'
  },
  {
    flex: 0.1,
    field: 'tubo',
    minWidth: 80,
    headerName: 'tubo'
  }
]



const TableResumen = () => {
  return (
    <Card>
      <CardHeader />
      <Box sx={{ height: 500 }}>
        <DataGrid columns={columns} rows={rows} />
      </Box>
    </Card>
  )
}

export default TableResumen