import React from 'react'
import SubsidiariesSliderSkelton from '../subsidiariesSlider'

const SubsidiaryCompaniesSliderBlockSkelton = ({page='home',isContactPage}) => {
  return (
    <section className={`max-md:my-[3rem] ${isContactPage ? 'px-19 my-[3.25rem]':'px-25 max-lg:px-19 my-[6.25rem]'} max-md:px-15 max-sm:px-4`}>
        <div className={`grid ${isContactPage ? 'grid-cols-1':'grid-cols-2'} max-md:grid-cols-1 md:space-x-7 animate-pulse`}>
            <div className='w-10/12 max-md:w-full'>
            {/*Small Heading  */}
            <div className="mb-4 h-4.5 w-32 bg-gray-300 dark:bg-gray-600 rounded"></div>
            {/* Main heading */}
            <div className="space-y-2">
              <div className={`${isContactPage ? 'w-8/12 max-lg:w-full':'w-full'} h-10 max-md:w-11/12 max-sm:w-full bg-gray-300 dark:bg-gray-600 rounded-lg`}></div>
              <div className={` ${isContactPage ? 'hidden':''} xl:hidden max-md:hidden h-10 w-9/12 max-w-md bg-gray-300 dark:bg-gray-600 rounded-lg`}></div>
            </div>
        </div>
        {
          !isContactPage && (
        /* Top Right Block Skelton */
        <div className='space-y-2 pt-8'>
          <div className="h-4 w-11/12 bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
          <div className="h-4 w-9/12 bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
          <div className="lg:hidden max-sm:hidden h-4 w-10/12 bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
          <div className="xl:hidden h-4 w-4/12 max-sm:w-6/12 bg-gray-300 dark:bg-gray-500 rounded-lg"></div>
        </div>
          )
        }
        </div>
        
        <div className='mt-12 w-full'>
        {/* Slider Skelton */}
        <SubsidiariesSliderSkelton page={page}/>
      </div>
    </section>
  )
}

export default SubsidiaryCompaniesSliderBlockSkelton;