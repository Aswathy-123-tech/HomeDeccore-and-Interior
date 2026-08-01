import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import AdminContext from './admin/context/AdminContext.jsx'


createRoot(document.getElementById('root')).render(
<BrowserRouter>
<GoogleOAuthProvider clientId='620925577355-h79e0p17iijgemnimlme1k2oc6dv6s85.apps.googleusercontent.com'>
<AdminContext>
     <App /> 
</AdminContext>  
</GoogleOAuthProvider>  
</BrowserRouter> 
)
