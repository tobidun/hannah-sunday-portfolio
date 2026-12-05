import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Admin from "./components/Admin";
import { ContentProvider } from "./context/ContentContext";

function App() {
  if (window.location.pathname.startsWith("/admin")) {
    return <Admin />;
  }

  return (
    <ContentProvider>
      <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
      </div>
    </ContentProvider>
  );
}

export default App;
