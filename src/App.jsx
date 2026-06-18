import React from 'react'
import  Page1  from './components/Page1'

const App = () => {
  const cards = [
  {
    id: 1,
    title: "Lorem ipsum dolor sit amet",
    description: "A stylish sedan offering comfort, fuel efficiency, and advanced safety features for daily driving.",
    buttonText: "Satisfied",
    image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 2,
    title: "Explore Nature",
    description: "Powerful sports car delivering exceptional speed, sleek design, and thrilling performance on roads.",
    buttonText: "Explore",
    image: "https://images.unsplash.com/photo-1658500768740-5a019c0f8b3a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 3,
    title: "Mountain Escape",
    description: "Luxury SUV with spacious interiors, premium technology, and excellent off-road capabilities.",
    buttonText: "Visit",
    image: "https://plus.unsplash.com/premium_photo-1769952535171-4d96494f8ea8?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 4,
    title: "Beach Paradise",
    description: "Compact hatchback designed for city commuting, easy parking, and impressive fuel economy.",
    buttonText: "Relax",
    image: "https://plus.unsplash.com/premium_photo-1769952535010-ed12f123cfef?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 5,
    title: "City Lights",
    description: "Electric vehicle featuring zero emissions, fast charging, and a modern futuristic design.",
    buttonText: "Discover",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df"
  },
  {
    id: 6,
    title: "Forest Adventure",
    description: "Reliable pickup truck built for heavy loads, rugged terrains, and demanding work tasks.",
    buttonText: "Start",
    image: "https://plus.unsplash.com/premium_photo-1676521015267-9262bfa32d4c?q=80&w=749&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 7,
    title: "Desert Journey",
    description: "Family-friendly minivan offering comfortable seating, ample storage, and advanced entertainment systems.",
    buttonText: "Travel",
    image: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 8,
    title: "Countryside Living",
    description: "Convertible sports car providing open-air driving experiences with outstanding performance and style.",
    buttonText: "Learn More",
    image: "https://plus.unsplash.com/premium_photo-1694094313123-36509fc3e1ab?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 9,
    title: "Road Trip",
    description:"Off-road SUV engineered for adventure, durability, and confidence across challenging terrains.",
    buttonText: "Drive",
    image: "https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 10,
    title: "Historic Village",
    description:"Modern crossover balancing practicality, comfort, efficiency, and versatile everyday usability.",
    buttonText: "Visit",
    image: "https://images.unsplash.com/photo-1682863815594-0cb1f36b56e5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];
  return (
    <div>
      <Page1 cards={cards}/>
    </div>
  );
}

export default App