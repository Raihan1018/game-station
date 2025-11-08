import Lottie from "lottie-react";
import heroAnimation from "../../Animation/heroAnimation.json";
import SectionHeader from "../SectionHeader/SectionHeader";
import Slider from "../Slider/Slider";

const Hero = () => {
  return (
    <div className="flex flex-col-reverse md:flex-row items-center justify-between py-2 md:py-4 lg:py-6 ">
      <Slider />
    </div>
  );
};

export default Hero;
