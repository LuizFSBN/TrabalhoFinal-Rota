import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { AuthProvider } from './contexts/AuthContext';

export default function App(){
 return(
  <AuthProvider>
   <BrowserRouter>
    <Routes>
     <Route path="/" element={<Login/>}/>
     <Route path="/student" element={<StudentDashboard/>}/>
     <Route path="/admin" element={<AdminDashboard/>}/>
    </Routes>
   </BrowserRouter>
  </AuthProvider>
 )
}
