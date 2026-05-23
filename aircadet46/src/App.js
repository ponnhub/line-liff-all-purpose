import React, { Component } from 'react'
import App from 'base-shell/lib'
import _config from './config'
import liff from '@line/liff';

export default class Demo extends Component {


  componentDidMount() {

    
    liff.init({
      liffId: !window.location.href.includes('ngrok') ?  '1656985312-ze3ZO4BY' : '1656985312-Oyqa6Rv9',
      withLoginOnExternalBrowser: false, // Enable automatic login process
    })
  }


  render() {
    return <App config={_config} />
  }
}
