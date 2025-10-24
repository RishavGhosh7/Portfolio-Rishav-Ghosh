import { Hero, Experience, Tech } from "../components";

const HomePage = () => {
  return (
    <div className="relative z-10">
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Hero />
      </div>
      <div className="mt-8">
        <Experience />
      </div>
      <div className="mt-8">
        <Tech />
      </div>
    </div>
  );
};

export default HomePage;
