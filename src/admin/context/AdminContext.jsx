
import React, { createContext, useState } from 'react'

export const adProfUPdateContext = createContext("")

const AdminContext = ({children}) => {

 const [adProUpdateStatus,setAdProUpdateStatus] = useState("")
  return (
    <adProfUPdateContext.Provider value={{adProUpdateStatus,setAdProUpdateStatus}}>
        {
      children
        }

    </adProfUPdateContext.Provider>
  )
}

export default AdminContext