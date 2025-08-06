// ** React Imports
import { useRef } from 'react'

// ** Next Import
import Link from 'next/link'

// ** MUI Imports
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import Table from '@mui/material/Table'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import TableRow from '@mui/material/TableRow'
import TableHead from '@mui/material/TableHead'
import TableBody from '@mui/material/TableBody'
import Typography from '@mui/material/Typography'
import Box, { BoxProps } from '@mui/material/Box'
import CardContent from '@mui/material/CardContent'
import { styled, useTheme } from '@mui/material/styles'
import TableContainer from '@mui/material/TableContainer'
import TableCell, { TableCellBaseProps } from '@mui/material/TableCell'

// ** Third Party Imports
import ReactToPdf from 'react-to-pdf'

// ** Configs
import themeConfig from 'src/configs/themeConfig'


export type InvoiceStatus = 'Paid' | string
// ** Types
export type InvoiceType = {
    id: number
    name: string
    total: number
    avatar: string
    service: string
    dueDate: string
    address: string
    company: string
    country: string
    contact: string
    avatarColor?: string
    issuedDate: string
    companyEmail: string
    balance: string | number
    invoiceStatus: InvoiceStatus
  }

  export type InvoicePaymentType = {
    iban: string
    totalDue: string
    bankName: string
    country: string
    swiftCode: string
  }

export type SingleInvoiceType = {
    invoice: InvoiceType
    paymentDetails: InvoicePaymentType
  }

interface Props {
  data: SingleInvoiceType
}

const MUITableCell = styled(TableCell)<TableCellBaseProps>(({ theme }) => ({
  borderBottom: 0,
  padding: `${theme.spacing(1, 0)} !important`
}))

const CalcWrapper = styled(Box)<BoxProps>(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  '&:not(:last-of-type)': {
    marginBottom: theme.spacing(2)
  }
}))

const PrintResumen = () => {
  // ** Hook
  const theme = useTheme()

  // ** Ref
  const PreviewRef = useRef(null)

 
    return (
      <Card>
        <Box ref={PreviewRef}>
          <CardContent>
            <Grid container>
              <Grid item sm={6} xs={12} sx={{ mb: { sm: 0, xs: 4 } }}>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ mb: 6, display: 'flex', alignItems: 'center' }}>
                  <img src='/images/pages/gabin/rsz_gabin-no-background.png' alt='logo' width='60' height='45' />
                    <Typography variant='h6' sx={{ ml: 2, fontWeight: 700, lineHeight: 1.2 }}>
                      {themeConfig.templateName}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant='body2' sx={{ mb: 1 }}>
                       HOMEDEPOT 8746
                    </Typography>
                    <Typography variant='body2' sx={{ mb: 1 }}>
                     AV. SAN JERÓNIMO #630, LA
                    </Typography>
                    <Typography variant='body2'>OTRA BANDA, ALVARO</Typography>
                    <Typography variant='body2'> OBREGON, CDMX, C.P. 01090</Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item sm={6} xs={12}>
                <Box sx={{ display: 'flex', justifyContent: { xs: 'flex-start', sm: 'flex-end' } }}>
                  <Table sx={{ maxWidth: '300px' }}>
                    <TableBody>
                      <TableRow>
                        <MUITableCell>
                          <Typography variant='h6'>Orden-Resumen</Typography>
                        </MUITableCell>
                        <MUITableCell>
                          <Typography variant='h6'>{`#${4987}`}</Typography>
                        </MUITableCell>
                      </TableRow>
                      <TableRow>
                        <MUITableCell>
                          <Typography variant='body2'>Date Issued:</Typography>
                        </MUITableCell>
                        <MUITableCell>
                          <Typography variant='body2'>{'13 sept 2022'}</Typography>
                        </MUITableCell>
                      </TableRow>
                      <TableRow>
                        <MUITableCell>
                          <Typography variant='body2'>Date Due:</Typography>
                        </MUITableCell>
                        <MUITableCell>
                          <Typography variant='body2'>{'23 sept 2022'}</Typography>
                        </MUITableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </Box>
              </Grid>
            </Grid>
          </CardContent>

          <Divider sx={{ mt: 6.5, mb: 5.5 }} />

          <CardContent>
            <Grid container>
              <Grid item xs={12} sm={6} sx={{ mb: { lg: 0, xs: 4 } }}>
                <Typography variant='subtitle2' sx={{ mb: 3, color: 'text.primary', letterSpacing: '.1px' }}>
                  Invoice To:
                </Typography>
                <Typography variant='body2' sx={{ mb: 2 }}>
                  {'Jordan Stevenson'}
                </Typography>
                <Typography variant='body2' sx={{ mb: 2 }}>
                  {'Hall-Robbins PLC'}
                </Typography>
                <Typography variant='body2' sx={{ mb: 2 }}>
                  {'7777 Mendez Plains'}
                </Typography>
                <Typography variant='body2' sx={{ mb: 2 }}>
                  {'(616) 865-4180'}
                </Typography>
                <Typography variant='body2' sx={{ mb: 2 }}>
                  {'don85@johnson.com'}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} sx={{ display: 'flex', justifyContent: ['flex-start', 'flex-end'] }}>
                <div>
                  <Typography variant='subtitle2' sx={{ mb: 3, color: 'text.primary', letterSpacing: '.1px' }}>
                    Bill To:
                  </Typography>
                  <TableContainer>
                    <Table>
                      <TableBody>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>Total Due:</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{'$12,110.55'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>Bank name:</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{'American Bank'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>Country:</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{'United States'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>IBAN:</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{'ETD95476213874685'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>SWIFT code:</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{'BR91905'}</Typography>
                          </MUITableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </div>
              </Grid>
            </Grid>
          </CardContent>

          <Divider sx={{ mt: 6.5, mb: 0 }} />
          PARTIDAS
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>#</TableCell>
                  <TableCell>tipo</TableCell>
                  <TableCell>id</TableCell>
                  <TableCell>medidas</TableCell>
                  <TableCell>accionamiento</TableCell>
                  <TableCell>tejido</TableCell>
                  <TableCell>duo</TableCell>
                  <TableCell>tejido de noche</TableCell>
                  <TableCell>$u.</TableCell>
                  <TableCell>cant.</TableCell>
                  <TableCell>$ST.</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>1-1</TableCell>
                  <TableCell>HOMEDEPOT Enrollable</TableCell>
                  <TableCell>Cocina</TableCell>
                  <TableCell>1m x 1m [1m2]</TableCell>
                  <TableCell>manual</TableCell>
                  <TableCell>Allegro 0-002-A1-02110 Ivory</TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>N/A</TableCell>
                  <TableCell>825</TableCell>
                  <TableCell>1</TableCell>
                  <TableCell>825</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Divider sx={{ mt: 6.5, mb: 0 }} />

          COMPONENTES
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>-</TableCell>
                  <TableCell>código</TableCell>
                  <TableCell>nombre</TableCell>
                  <TableCell>cant.</TableCell>
                  <TableCell>disp.</TableCell>
                  <TableCell>$u.</TableCell>
                  <TableCell>$st.</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <CardContent sx={{ pt: 8 }}>
            <Grid container>
              <Grid item xs={12} sm={7} lg={9} sx={{ order: { sm: 1, xs: 2 } }}>
                {/* <Box sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                  <Typography
                    variant='body2'
                    sx={{ mr: 2, color: 'text.primary', fontWeight: 600, letterSpacing: '.25px' }}
                  >
                    Salesperson:
                  </Typography>
                  <Typography variant='body2'>Tommy Shelby</Typography>
                </Box>

                <Typography variant='body2'>Thanks for your business</Typography> */}
              </Grid>
              <Grid item xs={12} sm={5} lg={3} sx={{ mb: { sm: 0, xs: 4 }, order: { sm: 2, xs: 1 } }}>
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

          <Divider sx={{ mt: 4.5, mb: 0 }} />

          <CardContent>
            <Typography variant='subtitle2' sx={{ color: 'text.primary' }}>
              <strong>Note:</strong> It was a pleasure working with you and your team. We hope you will keep us in mind
              for future freelance projects. Thank You!
            </Typography>
          </CardContent>
        </Box>
        <CardContent>
          <Box sx={{ mt: 0, width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
            <Link href={`/apps/invoice/print/${4987}`} passHref>
              <Button sx={{ mr: 4 }} target='_blank' component='a' variant='contained'>
                Print
              </Button>
            </Link>

            <ReactToPdf scale={0.845} targetRef={PreviewRef} filename={`invoice-${4987}.pdf`}>
              {({ toPdf }: { toPdf: () => void }) => {
                return (
                  <Button variant='contained' color='success' onClick={toPdf}>
                    Download
                  </Button>
                )
              }}
            </ReactToPdf>
          </Box>
        </CardContent>
      </Card>
    )
  
}

export default PrintResumen