// ** Next Import
import Link from 'next/link'

// ** MUI Imports
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Select, { SelectChangeEvent } from '@mui/material/Select'
import { GridRowId } from '@mui/x-data-grid'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import { forwardRef, ReactElement, Ref, useState } from 'react'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
// ** Icons Imports
import Close from 'mdi-material-ui/Close'
import { Fade, FadeProps } from '@mui/material'
import AddIcon from '@mui/icons-material/Add';

interface TableHeaderProps {
  value: string
  selectedRows: GridRowId[]
  handleFilter: (val: string) => void
}

const Transition = forwardRef(function Transition(
  props: FadeProps & { children?: ReactElement<any, any> },
  ref: Ref<unknown>
) {
  return <Fade ref={ref} {...props} />
})


const TableHeader = (props: TableHeaderProps) => {
  // ** Props
  const { value, selectedRows, handleFilter } = props
  const [show, setShow] = useState<boolean>(false)

  return (
    <Box
      sx={{
        p: 5,
        pb: 3,
        width: '100%',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    >
      <Select
        size='small'
        displayEmpty
        defaultValue=''
        sx={{ mr: 4, mb: 2 }}
        disabled={selectedRows && selectedRows.length === 0}
        renderValue={selected => (selected.length === 0 ? 'Actions' : selected)}
      >
        <MenuItem value='' disabled>
          Actions
        </MenuItem>
        <MenuItem value='Borrar'>Delete</MenuItem>
        <MenuItem value='Editar'>Edit</MenuItem>
        {/* <MenuItem value='Enviar Cotización'>Send</MenuItem> */}
      </Select>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
        <TextField
          size='small'
          value={value}
          placeholder='Buscar'
          sx={{ mr: 4, mb: 2, maxWidth: '180px' }}
          onChange={e => handleFilter(e.target.value)}
        />

          <Button sx={{ mr: 4, mb: 2 }} variant='contained' onClick={() => setShow(true)}>
            Casar vanos
          </Button>
          <Dialog
            fullWidth
            open={show}
            maxWidth='md'
            scroll='body'
            onClose={() => setShow(false)}
            TransitionComponent={Transition}
            onBackdropClick={() => setShow(false)}
          >
        <DialogContent sx={{ pb: 6, px: { xs: 8, sm: 15 }, pt: { xs: 8, sm: 12.5 }, position: 'relative' }}>
          <IconButton
            size='small'
            onClick={() => setShow(false)}
            sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          >
            <Close />
          </IconButton>
          <Box sx={{ mb: 8, textAlign: 'left' }}>
            <Typography variant='h5' sx={{ mb: 3, lineHeight: '2rem' }}>
               Casar Vanos
            </Typography>
            <Typography variant='body2'>
              Solo disponible para persianas Eclisse/Sheere Elegance,
            </Typography>
             <Typography variant='body2'>
              hasta 2 persianas por partida o 2 persianas independientes máximo..
            </Typography>
            <Typography variant='body2'>
              Se pueden casar vanos si van fuera de marco con diferentes alturas
            </Typography>
            <Typography variant='body2'>
              o en persianas con las mismas alturas.
            </Typography>
            <Typography variant='body2'>
              En persianas conectadas o con soporte intermedio, por
            </Typography>
            <Typography variant='body2'>
              defecto se casaran vanos (siempre que aplique), no es
            </Typography>
            <Typography variant='body2'>
              necesario especificarlo.
            </Typography>
            <Typography variant='body2'>
            Al eliminar un ID de vano, la numeración se recorre.
            </Typography>
          </Box>          
        </DialogContent>
        <DialogActions sx={{ pb: { xs: 8, sm: 12.5 }, justifyContent: 'center' }}>
          <Button variant='contained' sx={{ mr: 2 }} onClick={() => setShow(false)}>
            <AddIcon/>
            Agregar relacion de vanos
          </Button>
          <Button variant='outlined' color='secondary' onClick={() => setShow(false)}>
            Cerrar
          </Button>
        </DialogActions>
      </Dialog>
     
        
          <Button sx={{ mr: 4, mb: 2 }} variant='contained' onClick={() => setShow(true)}>
            Cassette Corrido
          </Button>
          <Dialog
            fullWidth
            open={show}
            maxWidth='md'
            scroll='body'
            onClose={() => setShow(false)}
            TransitionComponent={Transition}
            onBackdropClick={() => setShow(false)}
          >
        <DialogContent sx={{ pb: 6, px: { xs: 8, sm: 15 }, pt: { xs: 8, sm: 12.5 }, position: 'relative' }}>
          <IconButton
            size='small'
            onClick={() => setShow(false)}
            sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          >
            <Close />
          </IconButton>
          <Box sx={{ mb: 8, textAlign: 'left' }}>
            <Typography variant='h5' sx={{ mb: 3, lineHeight: '2rem' }}>
               Cassette Corrido
            </Typography>
            <Typography variant='body2'>
                Disponible para: Sheer Elegance únicamente con cassetete Flat.
            </Typography>
             <Typography variant='body2'>
             Únicamente se pueden integrar 2 persianas independientes.
            </Typography>
            <Typography variant='body2'>
              El ancho total de las persianas en el mismo cassette no puede rebasar los 3.8m.
            </Typography>
            <Typography variant='body2'>
              Al eliminar un ID de cassette, la numeración se recorre.
            </Typography>
          </Box>          
        </DialogContent>
        <DialogActions sx={{ pb: { xs: 8, sm: 12.5 }, justifyContent: 'center' }}>
          <Button variant='contained' sx={{ mr: 2 }} onClick={() => setShow(false)}>
            <AddIcon/>
            Agregar relacion de cassette
          </Button>
          <Button variant='outlined' color='secondary' onClick={() => setShow(false)}>
            Cerrar
          </Button>
        </DialogActions>
      </Dialog>
      
      </Box>
    </Box>
  )
}

export default TableHeader
