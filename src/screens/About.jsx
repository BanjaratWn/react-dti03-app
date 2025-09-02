import React from 'react'
import NavBar from '../components/NavBar'

function About() {
  return (
    <div>
        <NavBar/>
        <h1 style={{textAlign: "center",
          color: "blue"}}>
            About Page
            </h1>
        <hr />
        <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, harum magnam! Minus perferendis eligendi quisquam dolores, ea aperiam asperiores? Explicabo!
        </p>
    </div>
  )
}

export default About