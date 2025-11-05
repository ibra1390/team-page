import React from 'react'

export default function Card({image, name, role}) {
    return (
        <div> 
            <div className="flex items-start">
                <img src={image} alt={name} className="w-full"/>
                <p className="text-[10px] sm:text-[15px] lg:text-[20px] font-playfair" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }} >{role}</p>
            </div>
            <h2 className="font-bold text-base lg:text-xl">{name}</h2>
        </div>
    )
}
