import React from 'react'
import Card from './components/Card';

export default function App() {
  const teamMembers = [
        {   
            name: "Bill Mahoney",
            role: "PRODUCT OWNER",
            image: "/images/photo1.png"
        },
        {
            name: "Saba Cabrera",
            role: "ART DIRECTOR",
            image: "/images/photo2.png"
        },
        {
            name: "Shae Le",
            role: "TEACH LEAD",
            image: "/images/photo3.png"
        },
        {
            name: "Skylah Lu",
            role: "UX DESIGNER",
            image: "/images/photo4.png"
        },
        {
            name: "Griff Richards",
            role: "DEVELOPER",
            image: "/images/photo5.png"
        },
        {
            name: "Stan John",
            role: "DEVELOPER",
            image: "/images/photo6.png"
        },
    ];

  return (
    <div className="min-h-screen bg-white p-6 font-poppins">
      <div className="md:flex md:justify-between md:items-start mb-12">
        <h1 className="text-3xl md:text-4xl xl:text-5xl font-bold mb-4 md:mb-0 font-playfair">
          The creative crew
        </h1>
        <div className="md:max-w-sm xl:max-w-md ml-4">
          <h2 className="text-base md:text-xl xl:text-2xl font-semibold">
            Who we are
          </h2>
          <p className="text-sm md:text-xl xl:text-2xl">
            We are team of creatively diverse. driven. innovative individuals working in various locations from the world.
          </p>
        </div>
      </div>
        {/* Mobile - 2 columnas */}
        <div className="flex gap-12 md:hidden">
          <div className="flex-1 space-y-12">
            <Card {...teamMembers[0]} /> {/* Bill */}
            <Card {...teamMembers[2]} /> {/* Shae */}
            <Card {...teamMembers[4]} /> {/* Griff */}
          </div>
          <div className="flex-1 space-y-12 mt-8">
            <Card {...teamMembers[1]} /> {/* Saba */}
            <Card {...teamMembers[3]} /> {/* Skylah */}
            <Card {...teamMembers[5]} /> {/* Stan */}
          </div>
        </div>
        {/* Desktop - 3 columnas */}
        <div className="hidden md:flex gap-12">
          <div className="flex-1 space-y-12">
            <Card {...teamMembers[0]} /> {/* Bill */}
            <Card {...teamMembers[3]} /> {/* Skylah */}
          </div>
          <div className="flex-1 space-y-12 mt-20">
            <Card {...teamMembers[1]} /> {/* Saba */}
            <Card {...teamMembers[4]} /> {/* Griff */}
          </div>
          <div className="flex-1 space-y-12">
            <Card {...teamMembers[2]} /> {/* Shae */}
            <Card {...teamMembers[5]} /> {/* Stan */}
          </div>
        </div>
        <footer className="mt-20 pt-6 border-gray-300 text-center text-gray-600 text-sm">
          created by Ibraim Gonzalez
        </footer>   
    </div>
  )
}
