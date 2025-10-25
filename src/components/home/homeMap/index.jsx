import React from 'react'
import Image from 'next/image'
import map from '../../../../public/img/home/map.svg'

const HomeMap = () => {
  return (
    <div className='grid grid-cols-1 place-items-center my-[6.25rem]'>
        <Image src={map} alt='worldMap'></Image>
    </div>
  )
}

export default HomeMap;