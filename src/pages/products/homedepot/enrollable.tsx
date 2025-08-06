// ** MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Step from '@mui/material/Step'
import Typography from '@mui/material/Typography'
import Stepper from '@mui/material/Stepper'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import toast from 'react-hot-toast'
import { ChangeEvent,Fragment, MouseEvent, SyntheticEvent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import StepperWrapper from 'src/@core/styles/mui/stepper'
import StepLabel from '@mui/material/StepLabel'
import Divider from '@mui/material/Divider'
import BlindsCharacters from '../../../views/pages/blindsConfiguration/BlindsCharacters'
import BlindsDrive from '../../../views/pages/blindsConfiguration/BlindsDrive'
import BlindsResumen from 'src/views/pages/blindsConfiguration/BlindsResumen'
import { BlindsProvider } from 'src/context/BlindsContext'

  interface StateAccion {
    [key: string]: boolean
  }

  const steps = [
    {
      title: 'Enrollable',
      subtitle:'Configuración Persiana'
    },
    {
      title: 'Enrollable',
      subtitle:'Accionamiento'
    },
    {
      title: 'Enrollable',
      subtitle:'Resumen'
    }
  ]

const Enrollable = () => {
  const [activeStep, setActiveStep] = useState<number>(0)
  const [state, setState] = useState({
    manual:true,
    motorizada:false
  })
  const [ blinds, setBlinds ]= useState([''])

  const { t, i18n } = useTranslation()

  // ** Vars checkbox Action
  const { manual, motorizada } = state
  const errorCheckbox = [manual, motorizada].filter(v => v).length !== 2
 

  const onAddBlindCharacters = ({newBlind}:any)=>{
    if(blinds.includes(newBlind))return
    setBlinds([newBlind,...blinds])
    console.log(newBlind)
  }

  const handleOnChange = (event: ChangeEvent<HTMLInputElement>) => {
    //setState(!state);
    setState({ ...state, [event.target.name]: event.target.checked })
  };

    // Handle Stepper
  const handleBack = () => {
    setActiveStep(prevActiveStep => prevActiveStep - 1)
  }

  const handleBefore = () => {
    setActiveStep(prevActiveStep => prevActiveStep + 1)
  }
  
  const handleReset = () => {
    
    BlindsCharacters
    BlindsDrive
    
  }
  const onSubmit = () => {
    setActiveStep(activeStep + 1)
    if (activeStep === steps.length - 1) {
      toast.success('Form Submitted')
    }
  }

  const getStepContent = (step: number) => {
    
    switch (step) {
      case 0:
        return (
                <BlindsProvider>
                  <div onSubmit={onSubmit}>
                      <BlindsCharacters/>
                  </div>
                </BlindsProvider>
              )

        case 1:
              return (
                <div onSubmit={onSubmit}>
                  <BlindsDrive/>
                  <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Button size='large' variant='outlined' color='secondary' onClick={handleBack}>
                    Anterior
                  </Button>
                  <Button size='large' type='submit' variant='contained' onClick={handleBefore}>
                    Siguiente
                  </Button>
                </Grid>
                </div> 
              )
   
        case 2:
        return (
          <form key={2} onSubmit={onSubmit}>
             <BlindsResumen/>
          </form>
        )
        default:
        return null
      }
     
    }

    const renderContent = () => {
      if (activeStep === steps.length) {
        return (
          <Fragment>
            <Typography>All steps are completed!</Typography>
            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
              <Button size='large' variant='contained' onClick={handleReset}>
                Reset
              </Button>
            </Box>
          </Fragment>
        )
      } else {
        return getStepContent(activeStep)
      }
    }

    return (
      <Card>
        <CardContent>
          <StepperWrapper>
            <Stepper activeStep={activeStep}>
              {steps.map((step, index) => {
                const labelProps: {
                  error?: boolean
                } = {}
                if (index === activeStep) {
                  labelProps.error = false
                  if (
                    ( 
                      BlindsCharacters
                      ) &&
                    activeStep === 0
                  ) {
                    labelProps.error = true
                  } else if (
                      activeStep === 1
                  ) {
                    labelProps.error = true
                  } else {
                    labelProps.error = false
                  }
                }
  
                return (
                  <BlindsProvider>
                  <Step key={index}>
                    <StepLabel {...labelProps}>
                      <div className='step-label'>
                        <Typography className='step-number'>0{index + 1}</Typography>
                        <div>
                        <Typography className='step-title'>{step.title}</Typography>
                        <Typography className='step-subtitle'>{step.subtitle}</Typography>
                        </div>
                      </div>
                    </StepLabel>
                  </Step>
                  </BlindsProvider>
                )
              })}
            </Stepper>
          </StepperWrapper>
        </CardContent>
  
        <Divider sx={{ m: 0 }} />
  
        <CardContent>{renderContent()}</CardContent>
      </Card>
    )
  }

export default Enrollable