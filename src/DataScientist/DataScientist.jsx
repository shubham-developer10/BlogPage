// import React from "react";
// import { SubscribeData } from '../DataScientistDetail/SubscribeButton';
// import { ScientistData } from "../DataScientistDetail/ScientistData";
// import { Summarydata } from "../DataScientistDetail/SummaryCard";
// import RecommendBanner from "../assets/RecommendImage/RecommendBanner.svg"
// import LeftArrow from "../assets/RecommendImage/LeftArrow.svg"
// import RightArrow from "../assets/RecommendImage/RightArrow.svg"
// import DeltaSharing from "../assets/deltasharingImage/DeltaSharingBanner.svg"
// import dataAnalytics from "../assets/DataAnalyticsImage/DataAnalyticsBanner.svg"
// import CodeBlock from "../PythonSnippet/Python";



// export default function DataScientist() {
//   return (

//     <section className="border-t border-[#D9D9D9]">

//            {/* Container */}
//       <div className="max-w-[1260px] mx-auto ">

//         {/*------ Left and Right-section------ */}
//         <div className="flex flex-col md:flex-row">

//           {/* ---------------- Left Section ------------*/}
//           <div className="flex-1 py-8 md:px-12 space-y-6">


//             {/* -----------------------Summary------------------ */}
            
//                         {/* Conatiner */}
//                   <div className="max-w-[771px] md:p-0 p-3 ">
            
//                     {/* Top Heading */}
//                     <div className="font-DM-Sans font-bold bg-[#7833FE] text-white w-fit px-3 py-1 text-sm">
//                       Summary
//                     </div>
            
//                     {/* Summary-Points-section */}
//                     {Summarydata.map((item, index) => (
//                       <div key={index} className="bg-[#EEEDE9] p-8">
                        
//                         {/* Summary-Points */}
//                         <ul
//                           className=" flex flex-col gap-y-3
//                           list-disc list-outside pl-4"
//                         >
//                           {item.points.map((point, i) => (
//                             <li
//                               key={i}
//                               className=" text-[#0D0F12] max-w-[587px] font-DM-Sans
//                                 text-[18px] leading-[25px]">
//                               {point}
//                             </li>
//                           ))}
//                         </ul>
//                       </div>
//                     ))}
//                   </div>


//    {/* DataScientist-section */}

//  {ScientistData.map((item, index) => (
//   <div key={index} className="flex flex-col font-DM-Sans gap-y-5 md:p-0 p-3">

//     {/* Heading */}
//     <h1 className="font-semibold text-[20px] md:text-[35px] text-[#0D0F12] max-w-[496px] leading-tight">
//       {item.heading}
//     </h1>

//     {/* Paragraphs */}
//     <div className="flex flex-col gap-y-5 max-w-[740px] text-[#0D0F12]  ">

//       {item.paragraphs.map((para, i) => (
//         <p
//           key={i}
//           className="
//             text-[#0D0F12] text-[16px] md:text-[20px]">
//           {para}
//         </p>
//       ))}
//     </div>

//       {/* Delta Sharing Banner */}
//       <div>
//         <img src={DeltaSharing} className="h-auto object-cover" alt="Delta Sharing Banner" />
//       </div>

//       {/* Data Science Everywhere-section */}
//       <div className="max-w-[685px] text-[16px] md:text-[20px] text-[#0D0F12]">
//         <p>{item.primaryText}</p>

//         <CodeBlock/>

//         <p>{item.secondaryText}</p>

//       </div>

//   </div>
// ))}
// </div>

//           {/* ---------------- Right Section -sidebar ------------ */}
//           <div className="w-full md:w-[340px] border-l border-[#D9D9D9] bg-gray-50">
            
//             <div className="sticky top-0 pt-15  space-y-6 flex flex-col items-center sm:text-center">

//                         {/* Subsribe Container */}
//            <div className="w-full max-w-[395px]  bg-[#EEEDE9] px-6 py-6  flex flex-col  gap-6">
        
//                       {/* Headline */}
//                       <h2 className=" text-start max-w-[180px] text-lg font-medium font-DM-Sans text-[#0D0F12]">
//                         {SubscribeData.headline}
//                       </h2>

//                        {/* Button */}
//         <button className="max-w-[358px] flex justify-center py-2 px-3 sm:px-20 md:px-20 bg-[#FFD21F] text-[#0D0F12] font-semibold font-poppins text-sm 
//                      transition-all border-1 border-[#0D0F12]
//                      hover:-translate-y-1 hover:-translate-x-1
//                      hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)]">
//           {SubscribeData.buttonText}
//         </button>        
//       </div>

//             {/* Content in your Story-section */}
//               <div className="bg-white p-4 rounded-lg shadow sm:block hidden">
//                 <h3 className="font-semibold mb-3">
//                   Content in the story
//                 </h3>
//                 <ul className="space-y-2 text-sm text-gray-600">
//                   <li className="border-l-2 border-purple-500 pl-2">
//                     What does a Data Scientist Do?
//                   </li>
//                   <li>Skills Required</li>
//                   <li>Roadmap</li>
//                 </ul>
//               </div>

//             {/* Data Analytics-Banner */}
//             <div className="sm:block hidden">
//               <img src={dataAnalytics}
//               className="w-full h-full object-cover" alt="Data Analytics Banner" />
//             </div>


//             {/* Recommend Banner */}
//           <div className="w-full max-w-[395px] mt-20 bg-[#EEEDE9] pt-5 pl-5 pr-5 pb-6 flex flex-col gap-6 rounded-sm">
      
//       {/* Headline */}
//       <h2 className="w-full max-w-[222px] text-[20px] font-bold font-DM-Sans text-[#1A1A1A] leading-tight">
//         Recommended for you
//       </h2>

//       {/* Image */}
//       <div className='w-full max-w-[356px] h-auto'>
//         <img 
//           src={RecommendBanner} 
//           alt="Recommended for you" 
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Navigation Buttons Section */}
//       <div className="flex items-center gap-3 mt-1">
        
//         {/* Left Arrow (Inactive/Previous) */}
//         <button 
//           className="w-10 h-10 rounded-full border-2 border-[#D1D1D1] flex items-center justify-center 
//                      bg-transparent hover:bg-[#E5E5E5] transition-colors"
//           aria-label="Previous"
//         >
//           {/* Left Arrow */}
//           <img src={LeftArrow} alt="Previous" className="w-5 h-5 opacity-40" />
//         </button>

//         {/* Right Arrow */}
//         <button 
//           className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center 
//                      hover:scale-105 active:scale-95 transition-transform shadow-md"
          
//         >
//           {/* Using your Right Arrow Image - forcing it white if it's a black icon */}
//           <img src={RightArrow} alt="Next" className="w-5 h-5 brightness-0 invert" />
//         </button>
//       </div>

//     </div>




//             </div>
//           </div>

//         </div>

//       </div>
//     </section>
//   );
// }















import React, { useRef, useState } from "react";
import { SubscribeData } from '../DataScientistDetail/SubscribeButton';
import { ScientistData } from "../DataScientistDetail/ScientistData";
import { Summarydata } from "../DataScientistDetail/SummaryCard";
import RecommendBanner from "../assets/RecommendImage/RecommendBanner.svg"
import LeftArrow from "../assets/RecommendImage/LeftArrow.svg"
import RightArrow from "../assets/RecommendImage/RightArrow.svg"
import DeltaSharing from "../assets/deltasharingImage/DeltaSharingBanner.svg"
import dataAnalytics from "../assets/DataAnalyticsImage/DataAnalyticsBanner.svg"
import CodeBlock from "../PythonSnippet/Python";
import { ScrollableContent } from "../DataScientistDetail/ScrollableContent";




export default function DataScientist() {
 
  //  reference
  const datascienceRef = useRef(null);
  const skillsRef = useRef(null);
  const roadmapRef = useRef(null);
  const databasesRef = useRef(null);

  // active state
  const [activeIndex, setActiveIndex] = useState(0);

  // sidebar items or points
  const storyItems = [
    { title: "What Does a Data Scientist Do?", ref: datascienceRef },
    { title: "What Skills Do Data Scientists Need?", ref: skillsRef },
    { title: "Data Scientist Roadmap", ref: roadmapRef },
    { title: "Understand databases", ref: databasesRef },
  ];

  // click handler
  const handleClick = (ref, index) => {
    setActiveIndex(index);
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };


  return (
    <section className="border-t border-[#D9D9D9]">

           {/* Container */}
      <div className="max-w-[1260px] mx-auto ">

        {/* Left and Right-section */}
        <div className="flex flex-col md:flex-row">

          {/* ---------------- Left Section ------------*/}
          <div className="flex-1 py-8 space-y-6">

                         {/* -----------------------Summary------------------ */}
            
                         {/* Conatiner */}
                   <div className="max-w-[771px] md:p-0 p-3 ">
            
                     {/* Top Heading */}
                     <div className="font-DM-Sans font-bold bg-[#7833FE] text-white w-fit px-3 py-1 text-sm">
                       Summary
                     </div>
            
                     {/* Summary-Points-section */}
                     {Summarydata.map((item, index) => (
                       <div key={index} className="bg-[#EEEDE9] p-8">
                        
                         {/* Summary-Points */}
                         <ul
                           className=" flex flex-col gap-y-3
                           list-disc list-outside pl-4"
                         >
                           {item.points.map((point, i) => (
                             <li
                               key={i}
                               className=" text-[#0D0F12] max-w-[587px] font-DM-Sans
                                 text-[18px] leading-[25px]">
                               {point}
                             </li>
                           ))}
                         </ul>
                       </div>
                     ))}
                   </div>

   {/* DataScientist-section */}

 {ScientistData.map((item, index) => (
  <div key={index} className="flex flex-col font-DM-Sans gap-y-5 md:p-0 p-3">

    {/* Heading */}
    <h1 className="
      font-semibold
      text-[20px] md:text-[35px]
      text-[#0D0F12]
      max-w-[496px]
      leading-tight
    ">
      {item.heading}
    </h1>

    {/* Paragraphs */}
    <div ref={datascienceRef} className="flex flex-col gap-y-5 max-w-[740px] text-[#0D0F12]  ">

      {item.paragraphs.map((para, i) => (
        <p
          key={i}
          className="
            text-[#0D0F12]
            text-[16px] md:text-[20px]  "
        >
          {para}
        </p>
      ))}
    </div>

      {/* Delta Sharing Banner */}
      <div  ref={skillsRef}>
        <img src={DeltaSharing} className="h-auto object-cover" alt="Delta Sharing Banner" />
      </div>

      {/* Data Science Paragraph-section after delta sharing image */}
      <div className="max-w-[685px] text-[16px] md:text-[20px] text-[#0D0F12]">
        <p ref={roadmapRef} >{item.primaryText}</p>

        {/* Coding box */}
        <CodeBlock/>

      <p  ref={databasesRef} >{item.secondaryText}</p>

      </div>

  </div>
))}


</div>

          {/* ---------------- Right Section -sidebar ------------ */}
          <div className="md:block md:max-w-[340px] border-l border-[#D9D9D9] ">
            
            <div className="flex flex-col gap-y-5 sticky top-6 pl-2 pt-2  ">

            {/* Keep in Touch CTA-section */}
              <div className="bg-[#EEEDE9] p-4">
                <h3 className="font-semibold font-DM-Sans mb-3 text-[20px]">
                  Let’s keep in touch!
                </h3>
                <button className="w-full bg-[#FFD21F] py-2 cursor-pointer 
                 font-semibold font-poppins text-[#0D0F12] 
                 transition-all border-1 border-[#0D0F12]
                hover:-translate-y-1 hover:-translate-x-1
                 hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)]">
                  Subscribe
                </button>
              </div>

            {/* Content in your Story-section */}
            {ScrollableContent.map((content,index) =>(

               <div key={index} className=" hidden md:block bg-[#EEEDE9] p-2 max-w-[395px] font-DM-Sans ">
               
               {/* Content Heading */}
                <h3 className="font-bold font-DM-Sans text-[#0D0F12] py-2 ">
                 <span className="px-2">{content.heading}</span>
                </h3>

             <ul className="space-y-3 text-sm">
                  {storyItems.map((item, index) => (
                    <li
                      key={index}
                      onClick={() => handleClick(item.ref, index)}
                      className={`
                        cursor-pointer pl-2 transition-all
                        hover:text-purple-600 text-[#0D0F12]
                        ${
                          activeIndex === index
                            ? "border-l-3 border-purple-500 text-purple-600 font-medium"
                            : "border-l-2 border-transparent"
                        }
                      `}
                    >
                      {item.title}
                    </li>
                  ))}
                </ul>
              </div>

            ))}
             

            {/* Data Analytics-Banner */}
            <div className="hidden md:block">
              <img src={dataAnalytics}
              className="w-full h-full object-cover" alt="Data Analytics Banner" />
            </div>



                {/* Recommend Banner */}
          <div className="w-full max-w-[395px] mt-20 bg-[#EEEDE9] pt-5 pl-5 pr-5 pb-6 flex flex-col gap-6 rounded-sm">
      
      {/* Headline */}
      <h2 className="w-full max-w-[222px] text-[20px] font-bold font-DM-Sans text-[#1A1A1A] leading-tight">
        Recommended for you
      </h2>

      {/* Image */}
      <div className='w-full max-w-[356px] h-auto'>
        <img 
          src={RecommendBanner} 
          alt="Recommended for you" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Navigation Buttons Section */}
      <div className="flex items-center gap-3 mt-1">
        
        {/* Left Arrow (Inactive/Previous) */}
        <button 
          className="w-10 h-10 rounded-full border-2 border-[#D1D1D1] flex items-center justify-center 
                     bg-transparent hover:bg-[#E5E5E5] transition-colors"
          aria-label="Previous"
        >
          {/* Left Arrow */}
          <img src={LeftArrow} alt="Previous" className="w-5 h-5 opacity-40" />
        </button>

        {/* Right Arrow */}
        <button 
          className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center 
                     hover:scale-105 active:scale-95 transition-transform shadow-md"
          
        >
          {/* Using your Right Arrow Image - forcing it white if it's a black icon */}
          <img src={RightArrow} alt="Next" className="w-5 h-5 brightness-0 invert" />
        </button>
      </div>

    </div>



            </div>
          </div>

        </div>

      </div>
    </section>
  );
}