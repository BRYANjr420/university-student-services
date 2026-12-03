
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Layout from './Layout';
import Registration from './pages/Registration';
import Dashboard from './pages/Dashboard';
import Appointment from './pages/AppointmentBookings';
import DocumentRequest from './pages/DocumentRequest';
import ICTSupport from './pages/ICTSupport';
import Feedback from './pages/ServiceFeedback';

function App() {
  return(
    <BrowserRouter>
      <Routes>

        <Route path='/' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='registration' element={<Registration />}/>
          <Route path='appointment' element={<Appointment />}/>
          <Route path='document' element={<DocumentRequest />}/>
          <Route path='ict-support' element={<ICTSupport />}/>
          <Route path='feedback' element={<Feedback />}/>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App
