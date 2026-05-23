import { Button, Checkbox, Chip, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, FormControlLabel, FormGroup, Stack, TextField, Typography } from '@mui/material'
import DoneIcon from '@mui/icons-material/Done';
import Page from 'material-ui-shell/lib/containers/Page'
import React, { useState, useEffect} from 'react'
import { useParams} from 'react-router-dom'
// import { useAuth } from 'base-shell/lib/providers/Auth'
// import { useNavigate, useLocation } from 'react-router-dom'
import { useIntl } from 'react-intl'
import { useAuth } from 'base-shell/lib/providers/Auth'
// import { useMenu } from 'material-ui-shell/lib/providers/Menu'
// import { useTheme } from '@mui/material/styles'
import CustomPaper from '../../components/CustomPaper'

import { lineGroupSurveyPath, lineGroupSurveyUserPath } from '../../config/rtdbPaths'
import liff from '@line/liff/dist/lib'

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getDatabase, ref, get, child, set  } from "firebase/database";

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

const Survey = () => {
  const intl = useIntl()
  const { auth } = useAuth()

  const {
    displayName
  } = auth || {}

  // const navigate = useNavigate()
  // const location = useLocation()
  // const theme = useTheme()
  const [log, setlog] = useState(JSON.stringify(auth));
  const [user, setuser] = useState({
      displayName: ''
  });
  const [liffContext, setLiffContext] = useState('');
  const [personCount, setpersonCount] = useState(0);
  const [attendants, setAttendants] = useState([]);

  const [open, setOpen] = useState(false);
  // const { toggleThis } = useMenu()
  // const { setAuth } = useAuth()

  const getContext = async () => {
    let res = await liff.getContext()
    if (res.type === 'external') {
        res = {
            type: 'group',
            groupId : 'C3724de26ed66dfb9416151e7ee8cfb89',
            userId : '123'

        }
    }
    setLiffContext(res)
  }

  const getUserSurveyInfo = async () => {

    // let text = {
    //     type: 'text',
    //     text: 'getting survey info from DB'
    // }
    // liff.sendMessages([text])

    const dbRef = ref(getDatabase(app));
    await get(child(dbRef, lineGroupSurveyUserPath(liffContext.groupId, newEvent.id, liffContext.userId))).then((snapshot) => {
    if (snapshot.exists()) {
        console.log(snapshot.val());
        setpersonCount(snapshot.val().count)
        // text.text = JSON.stringify(snapshot.val())

    } else {
        console.log("No data available");
        // text.text = 'no data'
    }
    }).catch((error) => {
        console.error(error);
        // text.text = JSON.stringify(error)
    });

    // liff.sendMessages([text])


  }

  const getSurveySummary = async (id) => {


    let text = {
        type: 'text',
        text: 'getting survey info from DB'
    }

    const dbRef = ref(getDatabase(app));
    await get(child(dbRef, lineGroupSurveyPath(liffContext.groupId, id).concat('members'))).then((snapshot) => {
    if (snapshot.exists()) {
        console.log(snapshot.val());
        setAttendants(snapshot.val())
        text.text = JSON.stringify(snapshot.val())


    } else {
        console.log("No data available");
        // text.text = 'no data'
    }
    }).catch((error) => {
        console.error(error);
        // text.text = JSON.stringify(error)
    });

    // liff.sendMessages([text])


  }

    const events = [{
      id : '460001',
      title: `งานฌาปนกิจศพ\nคุณพ่อภาษกร เตชะสุรังกูล`,
      datetimeString: 'วันพฤหัสบดีที่ 24 มีนาคม 2565 เวลา 14.00น',
      options: [
          'แสดงความประสงค์ไปร่วมงาน',
          'ไม่สามารถไปร่วมงานได้'
      ],
      info: [
          {
              header:'ลิงค์เข้าร่วมงานออนไลน์',
              content: 'กดลิงค์ https://us02web.zoom.us/j/83520561203?pwd=bXBRT0M0Y0pHZ1FxY2YvaUZRNWNnQT09\nหรือใช้รหัสผ่าน\nMeeting ID: 835 2056 1203\nPasscode: 513436'
          },
          {
              header: 'QR Code',
              content: 'assets/images/qrcode.png'
          }
      ],
      created: Date.now(),
      theme: 'dark'
  }]
  let params = useParams()
  let id = params.id || '460001'
  let mode = params.mode
  let newEvent = events.find(e => e.id === id)

//   liff.sendMessages([{
//       type: 'text',
//       text :newEvent ? JSON.stringify(newEvent) :  'notfound'
//   }])

  useEffect(() => {
      if(!liffContext) getContext()
    });

    useEffect(() => {
        getUserSurveyInfo()
        

    }, [liffContext]);




  document.title = `สำรวจยอดร่วม${newEvent.title}`

  const groupContexts = {
    C3724de26ed66dfb9416151e7ee8cfb89: {
        name: 'ชุมนุมนักเรียนนายเรืออากาศรุ่นที่ 46'
    }
  }

  const handleClickOpen = () => {
    setOpen(true);
  };
  async function writeSurveyNodeData(userId, groupId, count) {

    return new Promise(async (resolve, _) => {
        const db = getDatabase(app);
        await set(ref(db, lineGroupSurveyUserPath(groupId, newEvent.id, userId)), {
        displayName: displayName,
        count: count
        })
        .then(_ => {
            setpersonCount(count)
            resolve(true)
        });
    })
}

  const handleSave = async () => {

    let count = document.getElementById('personsCount').value
    let displayName = document.getElementById('displayName').value
    let notifyGroup = document.getElementById('sendMessage').checked

    console.log(displayName);



    writeSurveyNodeData(liffContext.userId, liffContext.groupId, count).then(_ => {

        if (notifyGroup) liff.sendMessages([{type: 'text', text: `${displayName} ลงชื่อไปร่วมงาน ยอด ${count} คน`}])
        setOpen(false)
    });

  }
  const handleClose = () => {
    setOpen(false);
  };

  const confirmationDialog = () => {

    // const label = { inputProps: { 'aria-label': 'ส่งข้อความให้ทราบในกลุ่ม' } };

      return (<div>
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>ยืนยันส่งชื่อร่วมงาน</DialogTitle>
          <DialogContent>
            <DialogContentText>

              บันทึกชื่อ {displayName} หรือป้อนชื่ออื่นของท่าน
            </DialogContentText>
            <Stack direction="column" spacing={2}>
                <TextField
                defaultValue={displayName}
                margin="dense"
                id="displayName"
                label="ยศ/ชื่อ/นามสกุล หรือ ชื่อเล่น"
                type="text"
                variant="standard"
                onInput = {
                    (e) => setuser({
                        ...user,
                        displayName: e.target.value
                    })
                }
                />
                <TextField
                    id="personsCount"
                    autoFocus
                    defaultValue={personCount}
                    label="จำนวน (รวมผู้ติดตาม)"
                    type="number"
                    onBlur={(event) =>
                        event.target.value < 1
                            ? (event.target.value = 1)
                            : event.target.value
                    }
                    InputLabelProps={{
                        shrink: true,
                    }}
                />

                <FormGroup>
                    <FormControlLabel control={<Checkbox id='sendMessage' defaultChecked />} label="ส่งข้อความแจ้งในกลุ่ม" />
                </FormGroup>

            </Stack>

          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>ยกเลิก</Button>
            <Button onClick={handleSave}>ยืนยันส่งยอด</Button>
          </DialogActions>
        </Dialog>
      </div>)
  }


  if (!mode) {
    return (
        <Page
          pageTitle={intl.formatMessage({
            id: 'survey',
            defaultMessage: ' สำรวจยอด',
          })}
          // onBackClick={() => {
          //   navigate(-1)
          // }}
        >
          <CustomPaper elevation={6}>
            <div
              className={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: `100%`,
              }}
            >
    
            {newEvent.title.split('\n').map(text =>
                <Typography component="h1" variant="h5">
                    {text}
                </Typography>)}
            </div>
    
    
          <Typography variant="caption" display="block" gutterBottom>
            {newEvent.datetimeString}
          </Typography>
    
          <Stack direction="column" spacing={2}>
            {personCount ? <Chip
                label={`ไปร่วมงาน ${personCount} คน`}
                deleteIcon={<DoneIcon />} /> : <></> }
            <Button variant="contained" onClick={handleClickOpen}>{personCount > 0 ? 'แก้ไข' : newEvent.options[0]}</Button>
            <Button variant="outlined" onClick={ ()=> {writeSurveyNodeData(liffContext.userId, liffContext.groupId, 0)}} color="error">{newEvent.options[1]}</Button>
            </Stack>
          </CustomPaper>
          {/* <Typography variant="caption" display="block" gutterBottom>
                {log}
          </Typography> */}
    
          {confirmationDialog()}
        </Page>
      )
  }

  switch (mode) {
      case 'summary':
          getSurveySummary(newEvent.id)
          return (<div>{attendants.length}</div>)            
      default:
          return (<div></div>);
  }

}

export default Survey
