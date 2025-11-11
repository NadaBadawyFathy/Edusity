
import './App.css';
import About from './Components/About/About';
import Header from './Components/Header/Header';
import Home from './Components/Home/Home';
import Program from './Components/Program/Program';
import Campus from './Components/Campus/Campus';
import Testimonials from './Components/Testimonials/Testimonials';
import Contact from './Components/Contact/Contact';
import Footer from './Components/Footer/Footer';
import VideoPlayer from './Components/VideoPlayer/VideoPlayer';


function App() {
  return (
    <div className="App">
    <Header/>
    <Home/>
    <Program/>
    <About/>
    <Campus/>
    <Testimonials/>
    <Contact/>
    <Footer/>
    <VideoPlayer/>
    </div>
  );
}

export default App;
