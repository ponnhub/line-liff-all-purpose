import { Button, TextField, Typography } from '@mui/material'
import Page from 'material-ui-shell/lib/containers/Page'
import React, { useState, useEffect } from 'react'
import { useAuth } from 'base-shell/lib/providers/Auth'
import { useNavigate, useLocation } from 'react-router-dom'
import { useIntl } from 'react-intl'
import { useMenu } from 'material-ui-shell/lib/providers/Menu'
import { useTheme } from '@mui/material/styles'
import CustomPaper from '../../components/CustomPaper'
import liff from '@line/liff';
// import { lineUserInGroupPath } from '../../config/rtdbPaths'


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getDatabase, ref, set  } from "firebase/database";
import { lineUserInGroupPath } from '../../config/rtdbPaths'

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyACci5zesVguiZ1ZJvBT8A39Lw1ArH5Ogk",
    authDomain: "airsandbox-32146.firebaseapp.com",
    databaseURL:  !window.location.href.includes('ngrok.io')  ? "https://airsandbox-32146-default-rtdb.asia-southeast1.firebasedatabase.app" : "https://1354-122-155-138-34.ap.ngrok.io/?ns=airsandbox-32146-default-rtdb",// 
    projectId: "airsandbox-32146",
    storageBucket: "airsandbox-32146.appspot.com",
    messagingSenderId: "972724891468",
    appId: "1:972724891468:web:622a4bdddfa4b1297029e9",
    measurementId: "G-22NPS8MK28"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const SignIn = ({ redirectTo = '/my_account' }) => {
  const intl = useIntl()
  const theme = useTheme()
  const navigate = useNavigate()
  let location = useLocation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const { toggleThis } = useMenu()
  const { auth, setAuth } = useAuth()

  function handleSubmit(event) {
    event.preventDefault()
    authenticate({
      displayName: 'User',
      email: username,
    })
  }

  const authenticate = async (user) => {
    
    // liff
    // .sendMessages([
    //   {
    //     type: "text",
    //     text: JSON.stringify(user),
    //   },
    // ])
    // .then(() => {
    //   console.log("message sent");
    // })
    // .catch((err) => {
    //   console.log("error", err);
    // });

    setAuth({ isAuthenticated: true, ...user })
    toggleThis('isAuthMenuOpen', false)

    // const db = getDatabase(app);
    // await set(ref(db, lineUserInGroupPath('user.userId', 'groupId')), user)
    // .then(_ => liff.sendMessages([{
    //     type: 'text',
    //     text: 'done set user'
    // }]))
    // .catch(err => liff.sendMessages([{
    //     type: 'text',
    //     text: JSON.stringify(err)
    // }]))
    


    let from = new URLSearchParams(location.search).get('from')

    if (from) {
      navigate(from, { replace: true })
    } else {
      navigate(redirectTo, { replace: true })
    }
  }


  const updateDbUser = async (user, context) => {
    
  const db = getDatabase(app);
  await set(ref(db, lineUserInGroupPath(context.userId, context.groupId)), user)
  // .then(_ => liff.sendMessages([{
  //     type: 'text',
  //     text: 'done set user in sign in'
  // }]))
  // .catch(err => liff.sendMessages([{
  //     type: 'text',
  //     text: JSON.stringify(err)
  // }]))



  }

  useEffect(() => {

    //DEBUG
    // if (liff.isLoggedIn()) {
    //   liff.logout()
    //   setAuth({ isAuthenticated: false})
    // }

    if (liff.isInClient()) {
        // liff
        // .sendMessages([
        //   {
        //     type: "text",
        //     text: "in client, getting profile",
        //   },
        // ])
        // .then(() => {
        //   console.log("message sent");
        // })
        // .catch((err) => {
        //   console.log("error", err);
        // });

        liff.getProfile().then( async user => {     
                
          let context =  liff.getContext()
          await updateDbUser(user, context)     
          authenticate(user)
        })
      

      } else {
        if (!liff.isLoggedIn()) liff.login()
      }
      
    });

  return (
    <Page pageTitle={intl.formatMessage({ id: 'sign_in' })}>
      <CustomPaper elevation={6}>
        <div
          sytle={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: `100%`,
          }}
        >
          <Typography component="h1" variant="h5">
            {intl.formatMessage({ id: 'sign_in' })}
          </Typography>
          <form
            sytle={{ marginTop: theme.spacing(1) }}
            onSubmit={handleSubmit}
            noValidate
          >
            {/* <TextField
              value={username}
              onInput={(e) => setUsername(e.target.value)}
              variant="outlined"
              margin="normal"
              required
              fullWidth
              id="username"
              label={intl.formatMessage({ id: 'username' })}
              name="username"
              autoComplete="username"
              autoFocus
            />
            <TextField
              value={password}
              onInput={(e) => setPassword(e.target.value)}
              variant="outlined"
              margin="normal"
              required
              fullWidth
              name="password"
              label={intl.formatMessage({ id: 'password' })}
              type="password"
              id="password"
              autoComplete="current-password"
            /> */}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              style={{ margin: theme.spacing(3, 0, 2) }}
            >
              {intl.formatMessage({ id: 'sign_in' })}
            </Button>
          </form>

          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              width: '100%',
              justifyContent: 'space-between',
            }}
          >
            {/* <Link to="/password_reset">
              {intl.formatMessage({ id: 'forgot_password' })}?
            </Link>
            <Link to="/signup">
              {intl.formatMessage({ id: 'registration' })}
            </Link> */}
          </div>
        </div>
      </CustomPaper>
    </Page>
  )
}

export default SignIn
