import shoe from "../assets/shoe.png";
import amazon from "../assets/amazon.png";
import flipkart from "../assets/flipkart.png";
const Hero = () => {
  return (
    <section className="flex flex-col-reverse  md:flex-row items-center justify-between px-8 md:px-20 py-14">
      <div className="flex-1 mb-8 md:mb-0">
        <h1 className="text-6xl text-center md:text-8xl text-left font-extrablack mb-4 font-poppins text-shadow-lg">
          YOUR FEET
          <br /> DESERVE <br />
          THE BEST
        </h1>
        <p className="text-gray-600 text-lg mb-4 text-shadow-md">
          YOUR FEET DESERVE THE BEST AND WE’RE HERE TO <br />
          HELP YOU WITH OUR SHOES.YOUR FEET DESERVE <br />
          THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
          <br />
          SHOES.
        </p>
        <div className="flex gap-4 mb-4 font-poppins" >
          <button className="bg-primary text-white px-6 py-2 font-semibold rounded cursor-pointer hover:bg-red-700 transition-colors">Shop Now</button>
          <button className="border-4 border-gray-400  font-semibold text-gray-600 px-6 py-2 rounded hover:bg-gray-100 transition cursor-pointer ">
            Category
          </button>
        </div>
        <div>
            <span className="text-gray-400 font-poppins">Also Available On</span>
            <div className="flex flex-row gap-4 m-3">
                <img src={flipkart} alt="flipkart" className="w-[32px] h-auto"/>
                <img src={amazon} alt="amazon" className="w-[32px] h-auto" />
            </div>
        </div>
      </div>
      <div className=" flex-1">
        <img src={shoe} alt="Nike Shoe"  className="w-[90%] sm:w-[70%] md:w-[500px] lg:w-[650px] h-auto mx-auto transition-all duration-300"/>
      </div>
    </section>
  );
};

export default Hero;
