
import './App.css';
import AboutMe from './components/AboutMe';
import ContactSection from './components/ContactSection';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import Navbar from '/src/components/Navbar';
// import MyExperience from './components/Myexperience'

function App() {

  return <>
  <Navbar />
      <div id="hero"><HeroSection /></div>
      <div id="skills"><SkillsSection /></div>
      {/* <div id="experience"><MyExperience /></div> */}
      <div id="about"><AboutMe /></div>
      <div id="contact"><ContactSection /></div>
  
  </>;
}

export default App;