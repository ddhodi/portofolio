import Navbar from "./pages/Navbar";
import Hero from "./pages/Hero/Hero";
import About from "./pages/About/About";
import Project from "./pages/Project/Project";
import Contact from "./pages/Contact/Contact";
import Skills from "./pages/Skills/Skills";
import Footer from "./pages/Footer/Footer";


const App = () => {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Project />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
