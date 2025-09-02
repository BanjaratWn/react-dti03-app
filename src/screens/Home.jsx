import Footer from "../components/Footer.jsx"
import NavBar from "./../components/NavBar.jsx"

function Home() {
  return (
    <div>
        <NavBar/>
        <h1 style={{textAlign: "center",
          color: "blue"}}
            >Home Page
            </h1>
        <hr />
        <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam explicabo aspernatur sapiente quis repudiandae sed tempora temporibus voluptas amet natus?
        </p>
        <Footer/>
    </div>
  )
}

export default Home