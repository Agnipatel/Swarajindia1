// app/components/CardSection.tsx
'use client'

import React from 'react'
const cards = [
  {
    title: 'Project One',
    description: 'This is the first project description.',
    image: '/img/project-1.jpg',
  },
  {
    title: 'Project Two',
    description: 'Second project\'s unique content here.',
    image: '/img/project-2.jpg',
  },
  {
    title: 'Project Three',
    description: 'Final project with a custom hover effect.',
    image: '/img/project-3.jpg',
  },
]

export default function CardSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto mt-10 px-4">
      {cards.map((card, index) => (
        <div
          key={index}
          className="group relative h-64 rounded-xl overflow-hidden shadow-lg cursor-pointer"
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
            style={{ backgroundImage: `url(${card.image})` }}
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-60 transition duration-300"></div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-10 opacity-0 
                          group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
            <h2 className="text-xl font-bold">{card.title}</h2>
            <p className="text-sm mt-1">{card.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
