import logo from './logo.svg';
import './App.css';
import Blog from './Assignment/Blog';
import TaskList from './Assignment/TaskList';
import PersonDetails from './Assignment/PersonDetails';
import LoginStatus from './Assignment/LoginStatus';
import AllUsersComponent from './conditionalRendering/AllUsersComponent';
import Weather from './Assignment/WeatherDashboard1';
import WeatherDashboard from './Assignment/WeatherDashboard';
import MainCard from './Assignment/ContactCard';
import Greeting from './Assignment/DynamicGreetings';
import { Link } from "react-router-dom";
import {Route,Router,Routes} from 'react-router-dom';
import { April, August, December, February, January, July, June, March, May, November, October, September } from './Festival/FestivalMonths';
import { Navbar } from './Festival/Navbar';
import Stopwatch from './Assignment/StopWatch';
import Navbar1 from './Routing/navbar';
import Main from './Authentication/Main';
import { RegistrationForm } from './UserRegistrationForm/RegistrationForm';
import { BookingForm } from './UserRegistrationForm/BookingForm';
import Receipe from './Assignment/Receipe';
import Movies from './Assignment/Movies';
import Contextp from './UseContext/ThemeContent';
import MainShop from './shoppingCart/MainShop';

function App() {
  return (
    <div>
      {/* <Blog></Blog> */}
      {/* <TaskList></TaskList> */}
      {/* <PersonDetails></PersonDetails> */}
      {/* <LoginStatus></LoginStatus> */}.

      {/* <AllUsersComponent></AllUsersComponent> */}

      {/* <Weather></Weather> */}
      {/* <WeatherDashboard></WeatherDashboard> */}

      {/* <MainCard></MainCard> */}
      {/* <Greeting></Greeting> */}
     {/* <Stopwatch></Stopwatch> */}
    {/* <Navbar/>
      <Routes>
        <Route path="/jan" element={<January />} />
        <Route path="/feb" element={<February />} />
        <Route path="/mar" element={<March />} />
        <Route path="/apr" element={<April />} />
        <Route path="/may" element={<May />} />
        <Route path="/jun" element={<June />} />
        <Route path="/jul" element={<July />} />
        <Route path="/aug" element={<August />} />
        <Route path="/sep" element={<September />} />
        <Route path="/oct" element={<October />} />
        <Route path="/nov" element={<November />} />
        <Route path="/dec" element={<December />} />
      </Routes> */}

      {/* <Navbar1></Navbar1> */}
      {/* <Main></Main> */}
      {/* <RegistrationForm/>
      <BookingForm/> */}
        {/* <Receipe/> */}
        {/* <Movies/> */}
        {/* <Contextp/> */}
        <MainShop/>
    </div>
  );
}

export default App;
