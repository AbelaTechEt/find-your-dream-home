import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import Stats from "./components/Stats";
import WhyChooseUs from "./components/WhyChooseUs";
import PopularResidences from "./components/PopularResidences";
import Testimonials from "./components/Testimonials";
import ContactFooter from "./components/ContactFooter";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <SearchBar />

      {/* Task 2 */}
      <Stats />
      <WhyChooseUs />
      <PopularResidences />
      <Testimonials />
      <ContactFooter />
    </div>
  );
}

export default App;
