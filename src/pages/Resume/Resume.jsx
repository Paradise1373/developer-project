import { useEffect } from 'react'

import './resume.css'

function Resume() {
  
  useEffect(() => {
    const resumeBtns = document.querySelectorAll('.resume-btn')

    resumeBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
      const resumeDetails = document.querySelectorAll('.resume-detail')

      resumeBtns.forEach((btn) => {
        btn.classList.remove('active')
      })
      btn.classList.add('active')
      resumeDetails.forEach((detail) => {
        detail.classList.remove('active')
      })
      resumeDetails[idx].classList.add('active')
  })
})

  }, [])

  return (
    <section className='resume'>
      <div className='resume-container'>
        <div className='resume-box'>
          <h2>Why Hire Me?</h2>
          <p className='desc'>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Necessitatibus ab commodi est dolor enim.
          </p>
          <button className='resume-btn active'>Experience</button>
          <button className='resume-btn'>Education</button>
          <button className='resume-btn'>Skills</button>
          <button className='resume-btn'>About Me</button>
        </div>
        <div className='resume-box'>
          <div className='resume-detail experience'>
            <h2 className='heading'>
              My <span>Experience</span>
            </h2>
            <p className='desc'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam
              exercitationem nihil enim corporis esse facilis tempore assumenda
              quidem quaerat expedita.
            </p>
            <div className='resume-list'>
              <div className='resume-item'>
                <p className='year'>2023 - Present</p>
                <h3>Frontend Developer</h3>
                <p className='company'>Abc Crop</p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia
                  dignissioms.
                </p>
              </div>
              <div className='resume-item'>
                <p className='year'>2022 - 2023</p>
                <h3>Full Stack Developer</h3>
                <p className='company'>Google</p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia
                  dignissioms.
                </p>
              </div>
              <div className='resume-item'>
                <p className='year'>2021 - 2022</p>
                <h3>Backend Developer</h3>
                <p className='company'>Youtube</p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia
                  dignissioms.
                </p>
              </div>
              <div className='resume-item'>
                <p className='year'>2020 - 2021</p>
                <h3>Frontend Developer</h3>
                <p className='company'>Xyz Inc.</p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia
                  dignissioms.
                </p>
              </div>
              <div className='resume-item'>
                <p className='year'>2019 - 2020</p>
                <h3>UI/UX Designer</h3>
                <p className='company'>Abc Inc.</p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia
                  dignissioms.
                </p>
              </div>
              <div className='resume-item'>
                <p className='year'>2018 - 2019</p>
                <h3>Junior Developer</h3>
                <p className='company'>Xyz Crop</p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia
                  dignissioms.
                </p>
              </div>
            </div>
          </div>
          <div className='resume-detail education'>
            <h2 className='heading'>
              My <span>Education</span>
            </h2>
            <p className='desc'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam
              exercitationem nihil enim corporis esse facilis tempore assumenda
              quidem quaerat expedita.
            </p>
            <div className='resume-list'>
              <div className='resume-item'>
                <p className='year'>2024</p>
                <h3>Programming Course</h3>
                <p className='company'>Online Course</p>
                <p>
                  Loren ipsum, dolor sit amet consectetur adipisicing elit.
                  Aliquid, harum.
                </p>
              </div>
              <div className='resume-item'>
                <p className='year'>2022 - 2023</p>
                <h3>Web Development BootCamp</h3>
                <p className='company'>Online Course Platform</p>
                <p>
                  Loren ipsum, dolor sit amet consectetur adipisicing elit.
                  Aliquid, harum.
                </p>
              </div>
              <div className='resume-item'>
                <p className='year'>2020</p>
                <h3>Certified Web Development</h3>
                <p className='company'>Online Course</p>
                <p>
                  Loren ipsum, dolor sit amet consectetur adipisicing elit.
                  Aliquid, harum.
                </p>
              </div>
              <div className='resume-item'>
                <p className='year'>2017 - 2018</p>
                <h3>Doctor Engineering</h3>
                <p className='company'>Cambridge University</p>
                <p>
                  Loren ipsum, dolor sit amet consectetur adipisicing elit.
                  Aliquid, harum.
                </p>
              </div>
              <div className='resume-item'>
                <p className='year'>2015 - 2017</p>
                <h3>Master of Computer Science</h3>
                <p className='company'>Cambridge University</p>
                <p>
                  Loren ipsum, dolor sit amet consectetur adipisicing elit.
                  Aliquid, harum.
                </p>
              </div>
              <div className='resume-item'>
                <p className='year'>2012 - 2015</p>
                <h3>Bachelor of Data science</h3>
                <p className='company'>Cambridge University</p>
                <p>
                  Loren ipsum, dolor sit amet consectetur adipisicing elit.
                  Aliquid, harum.
                </p>
              </div>
            </div>
          </div>
          <div className='resume-detail skills'>
            <h2 className='heading'>
              My <span>Skills</span>
            </h2>
            <p className='desc'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam
              exercitationem nihil enim corporis esse facilis tempore assumenda
              quidem quaerat expedita.
            </p>
            <div className='resume-list'>
              <div className='resume-item'>
                <i class='bx bxl-html5'></i>
                <span>HTML5</span>
              </div>
              <div className='resume-item'>
                <i class='bx bxl-css3'></i>
                <span>CSS3</span>
              </div>
              <div className='resume-item'>
                <i class='bx bxl-javascript'></i>
                <span>Java Script</span>
              </div>
              <div className='resume-item'>
                <i class='bx bxl-react'></i>
                <span>React.js</span>
              </div>
              <div className='resume-item'>
                <i class='bx bxl-tailwind-css'></i>
                <span>Tailwind Css</span>
              </div>
              <div className='resume-item'>
                <i class='bx bxl-typescript'></i>
                <span>Type Script</span>
              </div>
              <div className='resume-item'>
                <i class='bx bxl-github'></i>
                <span>Github</span>
              </div>
              <div className='resume-item'>
                <i class='bx bxl-mongodb'></i>
                <span>MongoDB</span>
              </div>
              <div className='resume-item'>
                <i class='bx bxl-vuejs'></i>
                <span>Vue.js</span>
              </div>
            </div>
          </div>
          <div className='resume-detail about'>
            <h2 className='heading'>
              About <span>Me</span>
            </h2>
            <p className='desc'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam
              exercitationem nihil enim corporis esse facilis tempore assumenda
              quidem quaerat expedita.
            </p>
            <div className='resume-list'>
              <div className='resume-item'>
                <p>
                  Name <span>Abdullah Maghsoudi</span>
                </p>
              </div>
              <div className='resume-item'>
                <p>
                  Gender <span>Male</span>
                </p>
              </div>
              <div className='resume-item'>
                <p>
                  Status <span>Married</span>
                </p>
              </div>
              <div className='resume-item'>
                <p>
                  Age <span>29 Years Old</span>
                </p>
              </div>
              <div className='resume-item'>
                <p>
                  City <span>San Francisco</span>
                </p>
              </div>
              <div className='resume-item'>
                <p>
                  Nationality <span>American</span>
                </p>
              </div>
              <div className='resume-item'>
                <p>
                  Expereice <span>10+ Years</span>
                </p>
              </div>
              <div className='resume-item'>
                <p>
                  Full Time<span>Available</span>
                </p>
              </div>
              <div className='resume-item'>
                <p>
                  Freelance<span>Available</span>
                </p>
              </div>
              <div className='resume-item'>
                <p>
                  Phone <span>(+12) 234 567890</span>
                </p>
              </div>
              <div className='resume-item'>
                <p>
                  Email <span>Maghsoudi@gmail.com</span>
                </p>
              </div>
              <div className='resume-item'>
                <p>
                  Languages <span>English, Persion</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Resume
