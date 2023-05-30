import SocketContextComponent from 'common/socket/Component'
import { NextPage } from 'next'
import React, { useEffect } from 'react'


const SocketPage : NextPage = () => {


    useEffect(() => {
     
    },[])
  return (
    <SocketContextComponent>
        <div>
            SocketPage
        </div>
    </SocketContextComponent>
  )
}

export default SocketPage