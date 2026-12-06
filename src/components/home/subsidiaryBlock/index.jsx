import SubsidiariesSlider from '@/components/common/subsidiariesSlider';
import React from 'react'

const HomeSubsidiaryBlock = () => {
  return (
    <section className='my-[6.25rem] max-md:my-[3rem] px-25 max-lg:px-19 max-md:px-15 max-sm:px-4'>
        <div className='grid grid-cols-2 max-md:grid-cols-1 md:space-x-7'>
            <div>
            <h5 className="pb-2.5 text-xl font-medium" >Subsidiaries</h5>
          <h1 className="text-[2.625rem] leading-[1.2] headings-font-size primary-text-color secondary-font font-medium">
           Our Subsidiary Companies
          </h1>
        </div>
        <div>
            <p className='text-xl font-light opacity-70 pt-8'> These companies were successfully operating prior to the founding of INFIKOR in 2022 and now benefit from its strategic leadership:</p>
        </div>
        </div>
        <div className='mt-12'>
            <SubsidiariesSlider page='home'/>
        </div>
    </section>
  )
}

export default HomeSubsidiaryBlock;