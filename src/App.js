
import './App.css';
import Navbar from './nav/Navbar';
import Home from './home/Home';
import About from './about/About';
import Project from './projects/Project';
import Skills from './skills/Skills';
import Contact from './contact/Contact';

function App() {
  return (
    <div>
      <Navbar/>
      <Home/>
      <About/>
      <Project/>
      <Skills/>
      <Contact/>
    </div>
  );
}

export default App;
