import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import Stats from "./components/Stats";
import WhyChooseUs from "./components/WhyChooseUs";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <SearchBar />

      {/* Task 2 */}
      <Stats />
      <WhyChooseUs />
    </div>
  );
}

export default App;
