// ** MUI Imports
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'
import TableResumen from './TableResumen';
import { Button} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
// ** Next Import
import Link from 'next/link'



const BlindsResumen = () =>{ 
      return(
            <Grid container spacing={6}>
              <PageHeader 
                title={
                  <Typography variant='h5'>
                        Sala
                  </Typography>
                }
              />
              <Grid item xs={12}>
                  <Button color='success' variant='outlined'>
                    Agregar persiana
                    <AddIcon/>
                   </Button>
                    <TableResumen/>
                    <Link passHref href='/login'>
                    <Button color='error' variant='outlined'>
                      Cancelar        
                   </Button>
                   </Link>  
                   <Link passHref href='/Resumen/ordenResumen'>
                   <Button color='info' variant='outlined'>
                      Guardar Cambios                       
                   </Button>
                   </Link>                   
              </Grid>
            </Grid>
          ) 
}
export default BlindsResumen