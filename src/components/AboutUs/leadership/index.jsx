import React from 'react';
import Image from 'next/image';
import ajiChacko from '../../../../public/img/aboutus/aji-chacko-abraham.jpg'
import jaimon from '../../../../public/img/aboutus/jaimon-john-soman.jpg'


const LeaderShipBlock = () => {
  return (
    <section className="grid grid-cols-2 place-items-start max-md:grid-cols-1 lg:px-[5.5rem] md:px-[3.5rem] max-md:px-[3.5rem] max-2xl:space-x-15 max-md:space-x-0 lg:py-[3.25rem] max-sm:px-3.5 max-lg:pt-[2rem] max-md:pt-0 max-lg:pb-[2.3rem]">
        <div className='col-span-1 max-md:pb-3'>
          <h5 className="pb-2.5 text-xl font-medium" >Leadership</h5>
          <h1 className="text-[2.625rem] leading-[1.2] primary-text-color secondary-font font-medium">
            Meet Our Leaders
          </h1>
          <p className="text-xl font-light opacity-70 leading-7.5 pt-6">
            Our leadership team brings together deep industry expertise and a shared commitment to advancing global healthcare through innovation and integrity.
          </p>
        </div>
        <div className="col-span-1 flex gap-6 max-md:py-3">
          <div>
          <Image
            src={jaimon}
            alt="leader1 img"
            className="w-80 rounded-xl" // {/*w-[100%] max-md:w-[80%] max-sm:w-[90%] */}
          ></Image>
          <h5 className='text-center mt-5 text-xl font-medium secondary-font px-0'>Dr. Jaimon John Soman</h5>
          <p className='text-center font-light opacity-70 pt-1'>Founder & CEO </p>
          </div>
          <div>
            <Image
            src={ajiChacko}
            alt="leader2 img"
            className="w-80 rounded-xl" 
          ></Image>
          <h5 className='text-center mt-5 text-xl font-medium secondary-font'>Aji Chacko Abraham</h5>
          <p className='text-center font-light opacity-70 pt-1'>Chief Operating Officer</p>
          </div>
          
        </div>
      </section>
  )
}

export default LeaderShipBlock;