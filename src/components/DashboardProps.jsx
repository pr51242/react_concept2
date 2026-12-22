import React from 'react'
import Profile from './Profile'
const DashboardProps = ({username}) => {

  return (
    <div>
        <h1>Dashbord props</h1>
        <Profileprops username = {username} />
        
    </div>
  )
}

export default DashboardProps