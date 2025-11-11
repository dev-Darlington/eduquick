import About from "./components/About"
import Campus from "./components/Campus"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import Programs from "./components/Programs"
import Testimonials from "./components/Testimonials"

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <div className="container">
      <Programs />
      <About />
      <Campus />
      <Testimonials />
      <Contact />
      <Footer />
      </div>
    </div>
  )
}
export default App