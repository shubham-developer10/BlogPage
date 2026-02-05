import React from "react";
import { HeroData } from "../HeroData/HeroData";
import Banner from "../assets/HeroAssets/Banner/HeroBanner.svg"


export default function Hero() {
  return (
    
    <section className="w-full py-6 sm:py-8 lg:py-12 lg:px-14 p-3  bg-no-repeat bg-cover bg-center "
   style={{ backgroundImage: "url('/grid-desktop.svg')" }}>


      <div className="max-w-[1260px] mx-auto px-1 mb-5 text-xs  text-[#686868]">
        <span>/ Blog / Data Science</span>
      </div>
    
      {/* Container */}
      <div className=" flex flex-col lg:flex-row items-stretch
          gap-3 lg:gap-4
          bg-[#EEEDE9]
          max-w-[1260px] mx-auto
          px-2 sm:px-4 lg:px-6 py-6 lg:py-8 "
      >
        
        {HeroData.map((item, index) => (
          
          <React.Fragment key={index}>
            
            {/* Left-section */}
            <div className="flex-1 flex flex-col  ">
              
              {/* Heading + SubHeading */}
              <div>

                <h1 className="max-w-[535px] font-DM-Sans
                  text-[#0D0F12] font-bold  md:font-semibold
                  text-[25px] sm:text-3xl lg:text-[40px]
                  tracking-wide leading-10.5 ">
                  {item.heading}
                </h1>

                <p className="max-w-[490px] mt-4 text-sm md:text-xl font-normal tracking-wide leading-6.5 font-DM-Sans">
                {item.subHeading}
                </p>
              </div>

              {/* Tags */}
              <div className=" flex flex-wrap gap-2 sm:gap-3
                              mt-5 lg:mt-auto  ">

                {item.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="
                      bg-[#D9D9D9] text-[#0D0F12]
                      font-DM-Sans
                      px-3 py-1
                      text-xs sm:text-sm
                      whitespace-nowrap
                    "
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </div>

            {/* Right-section */}
            <div className=" flex-1 flex items-center justify-center">
              <img
                src={Banner}
                alt="Hero Banner"
                className="
                  w-full
                  max-w-[598px] lg:max-w-full
                  h-auto object-cover "
              />
            </div>

          </React.Fragment>
        ))}
      </div>
    </section>
  );
}