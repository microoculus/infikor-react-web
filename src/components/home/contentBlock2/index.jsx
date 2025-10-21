import React from 'react'
import CardSlider from '../cardSlider'
import img1 from '../../../../public/img/home/focus-areas-1.jpg';
import img2 from '../../../../public/img/home/img-8.jpg';
import img3 from '../../../../public/img/home/focus-areas-4.jpg';
import img4 from '../../../../public/img/home/focus-areas-5.jpg';
import img5 from '../../../../public/img/home/focus-areas-6.jpg';
import img6 from '../../../../public/img/home/focus-areas-7.jpg';
import img7 from '../../../../public/img/home/img-9.jpg';


const ContentBlock2 = () => {

    const cardData = [
        {
            title:'Pharmaceutical Sales & Marketing',
            image:img1
        },
        {
            title:'Logistics & Distribution',
            image:img2
        },
        {
            title:'In-licensing & Out-licensing',
            image:img3
        },
        {
            title:'Generic Drug Development',
            image:img4
        },
        {
            title:'Sterile Manufacturing',
            image:img5
        },
        {
            title:'Regulatory Affairs & GMP Consulting',
            image:img6
        },
        {
            title:'Pharmaco Vigilance Services',
            image:img7
        },
    ]


  return (
    <section className="grid grid-cols-2 place-items-center max-lg:grid-cols-1 lg:px-[5.5rem] md:px-[3.5rem] max-md:px-[3.5rem] xl:space-x-20 max-xl:space-x-15 max-md:space-x-0 lg:py-[6.25rem] max-sm:px-3.5 max-lg:pt-[5rem] max-md:pt-[8.1rem] max-lg:pb-[2.3rem]">
        <div>
          <h5 className="pb-2.5 text-xl font-medium" >Our Focus Areas</h5>
          <h1 className="text-[2.625rem] leading-[1.2] headings-font-size primary-text-color font-[--secondary-font] font-semibold">
           Focused Investments. Global Impact.
          </h1>
          <p className="text-xl font-extralight leading-7.5 pt-6">
            By consolidating leadership, resources, and strategic vision, INFIKOR empowers its subsidiaries to achieve greater impact across global markets. Our collective strength lies in expertise across multiple domains:
          </p>
        </div>
        <div className="py-5 max-md:py-3 max-w-full">
          <CardSlider data={cardData}/>
        </div>
        
      </section>
  )
}

export default ContentBlock2