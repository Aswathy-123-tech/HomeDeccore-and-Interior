import { 
  faBars,
  faGear, faHouse, 
  faUsers, faRightFromBracket, faXmark,
  faBook, faImage, faMessage,
  faCalendarCheck,
  faCirclePlus,
  faComments
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { adProfUPdateContext } from '../context/AdminContext'
import { serverUrl } from '../../services/serverUrl'

const AdminSidebar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  const [adminDetails, setAdminDetails] = useState({
    username: "",
    profile: ""
  })

  const { adProUpdateStatus } = useContext(adProfUPdateContext)
  const logout = ()=>{
    sessionStorage.removeItem("existingUser")
     sessionStorage.removeItem("token")
navigate('/')
  }

  const menuItems = [
    { id: "home", label: "Home", icon: faHouse, path: "/admin-dshbrd" },
    { id: "user", label: "Manage User", icon: faUsers, path: "/mng-user" },
    { id: "booking", label: "Booking", icon: faCalendarCheck, path: "/adbook" },
    { id: "addproduct", label: "Add Product", icon: faCirclePlus, path: "/add-product" },
   { id: 3, label: "Testimony", icon: faComments, path: "/admin-testi" },
    { id:"designs", label: "AddDesigns", icon: faImage, path: "/designs" },
    { id: "setting", label: "Settings", icon: faGear, path: "/settings" },
    { id: "logout", label: "Logout", icon: faRightFromBracket, path: "/logout" }
  ]

  useEffect(() => {
    const userData = sessionStorage.getItem("existingUser")

    if (userData) {
      const user = JSON.parse(userData)
      setAdminDetails({
        username: user.username || "",
        profile: user.profile || ""
      })
    }
  }, [adProUpdateStatus])

  return (
    <>
      <div className="lg:hidden flex justify-between items-center bg-gray-900 text-white px-4 py-3">
        <h1 className="text-xl font-bold">DREAMNEST</h1>
        <button onClick={() => setIsOpen(!isOpen)}>
          <FontAwesomeIcon icon={isOpen ? faXmark : faBars} size="lg" />
        </button>
      </div>

      <div
        className={`fixed top-0 left-0 h-screen w-64 bg-gray-900 p-6 flex flex-col transform transition-transform duration-300 z-50
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 lg:static`}
      >

        <div className="flex flex-col items-center mb-10">
          <img
            src={
              adminDetails.profile === ""
                ? "https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png"
                : `${serverUrl}/uploads/${adminDetails.profile}`
            }
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-gray-500 mb-3"
          />

          <span className="text-white text-lg font-semibold">
            {adminDetails.username}
          </span>
        </div>

        <nav className="flex flex-col gap-4">
          {menuItems.map((item) => {
            const active = location.pathname === item.path
            return (
<button
  key={item.id}
  onClick={() => {
    if (item.id === "logout") {
      logout(); 
    } else {
      navigate(item.path);
    }
    setIsOpen(false);
  }}
  className={`flex items-center px-4 py-2 rounded-lg transition
    ${active 
      ? "bg-gray-700 text-white font-semibold"
      : "text-gray-300 hover:bg-gray-800 hover:text-white"}`}
>
  <FontAwesomeIcon icon={item.icon} className="mr-3" />
  {item.label}
</button>
            )
          })}
        </nav>
      </div>
    </>
  )
}

export default AdminSidebar
