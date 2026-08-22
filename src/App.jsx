import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Introduction from "./components/Intro";
import FeaturedWork from "./components/FeaturedWorks";
import Studio from "./components/Studio";
import Services from "./components/Services";
import Philosophy from "./components/Philosophy";
import Testimonial from "./components/Testimonial";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
    return (
        <>
            <Navbar />

            <main>
                <Hero />

                <Introduction />

                <FeaturedWork />

                <Studio />

                <Services />

                <Philosophy />

                <Testimonial />

                <Contact />
            </main>

            <Footer />
        </>
    );
}

export default App;