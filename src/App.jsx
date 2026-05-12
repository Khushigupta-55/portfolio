import { useState } from "react";
import "./App.css";

function App() {

  const [section, setSection] = useState("home");
  return (

<div className="mainContainer">

  <div className="topNavbar">
    <p>Khushi`s Portfolio</p>
    <h2>khushi Gupta | {section} </h2>
  </div>

    <div className="container">
      {/* LEFT SIDEBAR */}
      <div className="sidebar">

        <h1>Khushi</h1>
        <h1>Gupta</h1>

        <ul>

          <li onClick={() => setSection("Home")}>
            Home
          </li>

          <li onClick={() => setSection("About")}>
            About
          </li>

          <li onClick={()=> setSection("Education")}>
            Education
          </li>

          <li onClick={()=> setSection("Skills")}>
            Skills
          </li>

          <li onClick={() => setSection("Project")}>
            Project
          </li>

          <li onClick={() => setSection("Contact")}>
            Contact
          </li>

        </ul>

      </div>

      {/* RIGHT CONTENT */}

      <div className="content">

        {
          section === "Home" && (
            <div className="box">

              <h2>Hello I'm Khushi 👋</h2>

              <p>
                Frontend Developer & React Learner
              </p>
              <br></br>

              <p>I build responsive and modern web application using
                HTML, CSS, JavaScript and React.
              </p>

              <br></br>

              <button>{"Download Resume"}</button>

            </div>
          )
        }

        {
          section === "About" && (
            <div className="box">

              <h2>About Me</h2>

              <p>
                I am Khushi Gupta , a BCA student and fullstack developer 
                passionate about creating responsive and user-friendly Website.
              </p>
              <br></br>
              <p>Currentlt learing React.js and backend development.
                I enjoy building modern UI designs and improving my codding skills.
              </p>

            </div>
          )
        }

        {
          section==="Education" && (
            <div className="box">
              <h2>.Graduation</h2>
              <p>Bechelor of Computer Applications (BCA) from.
                DR.Virendra Swarup Institute of Computer Studies,Kanpur
                2024-Present
                CGPA: 7.56
              </p>

              <h2>.12th</h2>
              <p>B.B.S.S School,Bewar (Mainpuri).
                <br></br>
                Stream: Mathmatics
              </p>

             <h2>.10th</h2>
              <p>B.B.S.S School,Bewar (Mainpuri).
                <br></br>
              </p>
            </div>

          )
        }

        { 
          section==="Skills" && (
            <div className="box">
              <h1>Skills</h1>
              <h3>.HTML</h3>
              <h3>.CSS</h3>
              <h3>.JavaScript</h3>
              <h3>.React.js</h3>
              <h3>.Responsive Design</h3>
              <h3>.Flexbox</h3>
              <h3>.Python</h3>
              <h3>.SQL</h3>
            </div>
              
          )
        }

        {
          section === "Project" && (
            <div className="box">

              <h1>My Projects</h1>
              <br></br>
              <h3>1.Portfolio Website</h3>
              <p>Personal portfolio built using React, HTML and CSS.
                Responsing design with sidebar navigation.
              </p>
              <br></br>
              <h3>2.Wearther App</h3>
              <p>Weather app using API to show live weather data.</p>
              <br></br>
              <h3>3.Todo App</h3>
              <p>Task management app with add/delete features.</p>

            </div>
          )
        }

        {
          section === "Contact" && (
            <div className="box">

              <h2>Contact Me</h2>

              <p>
                Email : kg3755486@gmail.com
                <br></br>
                GitHub: github.com/khushigupta-55 
                <br></br>
                LinkedIn: linkedin.com/in/khushi-gupta-981212339
              </p>

            </div>
          )
        }

     </div>

    </div>
     <footer className="footer">

      <p>© 2026 Khushi Gupta | All Rights Reserved </p>

    </footer>

</div>
 );
}

export default App;