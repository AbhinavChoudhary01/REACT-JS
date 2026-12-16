import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  const users =[
    {
      img:'https://images.unsplash.com/photo-1687181463672-5a450f2bd9d5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      color:'royalblue',
      intro:'Prime customers, that have access to banking credit and are satisfied with the current product',
      tag:'Satisfied'
    },
    {
      img:'https://images.unsplash.com/photo-1792489067821-d8206a8e9f59?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      color:'lightseagreen',
      intro:'Prime customers, that have access to banking credit and are not satisfied with the current service',
      tag:'Underserved'
    },
    {
      img:'https://images.unsplash.com/photo-1657727534676-cac1bb160d64?q=80&w=704&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      color:'orange',
      intro:'Customers from near-prime and sub-prime segments with no access to bank creadits',
      tag:'underbanked'
    },
     {
      img: 'https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      color:'pink',
      intro: 'Customers who are interested in underwear but have not made a purchase yet',
      tag: 'Underloan'
    }
  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App
