import logo from './logo.svg';
import './App.css';
import {Routes, Route} from "react-router-dom"
import Home from './Home';
import AboutUs from './AboutUs';
import UserInfo from './UserInfo';
import NotFound from './NotFound';
import Header from './Header';

function App() {
  return (
    <>
    <Header />
      <Routes>
       
       <Route path="/" element={<Home />} />
       <Route path="/aboutus" element={<AboutUs />} />
       <Route path="/userinfo/:iddetails" element={<UserInfo />} />
       <Route path="*" element={<NotFound />} />
      </Routes>
      </>
    
  );
}

export default App;
