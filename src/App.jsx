import './index.css'; 
import AboutMe from "./components/AboutMe";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Certificates from "./components/Certificates";

function App(){
  return (
    <>
      <div 
        className="min-h-screen text-gray-900 font-mono">
      <header className="text-center py-8 bg-pink-800 text-white">
        <h1 className="text-4xl font-bold">My Portfolio</h1>
      </header>
      <main className="max-w-6xl mx-auto p-6">
        <AboutMe />
        <Education />
        <Experience />
        <Skills />
        <Contact />
        <Certificates />
      </main>
    </div>
    </>
  )
};
export default App;
