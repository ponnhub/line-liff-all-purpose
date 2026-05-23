import { Typography } from '@mui/material'
import React from 'react'

// import { useAsync } from "react-async"
import { Link } from 'react-router-dom'
import liff from '@line/liff';

  const LandingPage = () => {
  

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
      }}
    > 
    { !liff.isInClient()  ? <Typography>กรุณากดเปิดลิงค์จากกลุ่มไลน์บนมือถือ</Typography> :
   
      <React.Fragment>

      
      <h2>แบบสำรวจ</h2>
      <div>
        <Link to="/survey">เปิด</Link>
      </div>
      </React.Fragment>
      
    }
      
    </div>
  )
}
export default LandingPage
