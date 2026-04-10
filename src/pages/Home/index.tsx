import Info from "../../components/About/Info";
import Contact from "../../components/Experience/Contact";
import Timeline from "../../components/Experience/Timeline";
import Footer from "../../components/Footer";
import Hero from "../../components/Hero";
import Skills from "../../components/Skills";
import Container from "../../components/ui/Container";
import Projects from "../project";

const Home = () => {
  return (
    <main>
      <Hero />
      <Info />
      <Skills />
      <Projects />

      <Container>
        <Timeline />
      </Container>

      <Container>
        <Contact />
      </Container>

      <Footer />
    </main>
  );
};

export default Home;
