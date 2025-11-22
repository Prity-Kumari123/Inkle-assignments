import * as React from 'react';
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

import AppBar from '@mui/material/AppBar'

import { useNavigate } from 'react-router-dom';


const Header = () => {

    return (<AppBar
        className='noPrint'
        position="static"
        color='inherit'
        sx={{textAlign: 'center', boxShadow: 0, borderBottom: '1px solid #ccc', width: '94%', marginLeft: '2rem'}}
    >
        <Grid container style={{ background: '#fff' }} className='py-2 text-left b-header'>
            
            <Grid item xs={12} sm={6} md={6} lg={6} className='text-left'>
                <Typography
                    component="h1"
                    variant="h5"
                    style={{ fontSize: '26px' }}
                >
                    INKLE
                </Typography>
            </Grid>
        </Grid>
    </AppBar>);
}

export default Header;