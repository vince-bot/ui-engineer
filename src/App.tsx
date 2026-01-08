import React from "react";
import "./App.css";
import CustomIcon from "components/svg-custom/CustomIcon";
import { useScreenHeight } from "hooks/useScreenHeight";
import { carData } from "data/carData";


function App() {
  const banner = "assets/images/background.jpeg";
  const carImage = "assets/images/Sports Car White.svg";
  const logo = "assets/images/sesimi-logo.svg"

  const height = useScreenHeight();

  let filteredCarData;

  if (height <= 1080) {
    const purple = carData.find(item => item.color === "purple");
    const skyblue = carData.find(item => item.color === "skyblue");
    filteredCarData = [purple, skyblue].filter(Boolean);
  } else {
    filteredCarData = carData;
  }
    console.log('filteredCarData:', filteredCarData);
  return (
    <>
      <section>
        <div 
          className="relative overflow-hidden w-full aspect-bg-xl-ratio min-h-[35vh] lg:aspect-bg-xl-ratio 2xl:aspect-bg-2xl-ratio h-4xl:min-h-[35] h-5xl:min-h-[85vh]"
        >
          <img
            src={banner}
            alt="Hero Banner Background"
            className=" absolute inset-0 w-full h-full object-cover object-top z-0"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/20 to-black/0"/>

          <div className="absolute flex flex-col left-7 h-full items-center justify-center z-10">
            <div className="flex flex-col text-white">
              <span className="text-4xl lg:text-10xl h-6xl:text-[110px] font-semibold">
                Ready to
              </span>

              <span className="text-4xl lg:text-10xl h-6xl:text-[110px] -mt-5 font-semibold">
                own a car?
              </span>

              <p className="pt-2 text-lg lg:text-4xl h-6xl:text-[40px]">
                Your Ride, Your Savings
              </p>
            </div>
          </div>
          <div className="relative w-full h-full">
            <img
              src={carImage}
              alt="Sports Car White"
              className="absolute bottom-5 right-10"
            />
          </div>
        </div>
      </section>
      <section>
        <div className="py-[150px] px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-[6.5rem] gap-y-14">
            {filteredCarData.map((item, index) => (
              <div key={index} className="flex flex-col justify-center text-center">
                <CustomIcon 
                  iconType="car"
                  fill={item.hex} 
                  className="w-full lg:w-[448px] lg:h-[147px] xl:w-full text-center"
                />
                <span className="font-bold text-black text-[3rem] text-center">
                  {item.name}
                </span>
                <div className="flex justify-center">
                  <span className="text-md">For</span>
                  <span className="text-4xl font-bold pl-2">
                    {item.price}
                  </span>
                </div>
                <button className="mt-7 text-deep-teal bg-lime-green px-5 py-5 text-4xl rounded-md w-full font-bold">
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section>
        <div className="bg-deep-teal text-lime-green px-8 py-10 flex flex-col">
          <div className="flex justify-between items-center">
            <span className="text-4xl">Vince Quinaging</span> 
             <img
              src={logo}
              alt="Sesimi Logo"
              className="w-auto h-full object-cover inset-0 max-h-16"
            />
          </div>
          <p className="text-xl mt-10 leading-6 hidden h-6xl:block">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
        </div>
      </section>
      
    </>
  );
}

export default App;
