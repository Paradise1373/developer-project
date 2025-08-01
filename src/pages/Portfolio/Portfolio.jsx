import { useEffect } from 'react'
import './portfolio.css'

const Portfolio = () => {
  
  useEffect(() => {
    const rightArrow = document.querySelector('.arrow-right')
    const leftArrow = document.querySelector('.arrow-left')

    let index = 0

    const activePortfolio = () => {
      const imgSlide = document.querySelector('.img-slide')
      const portfolioDetails = document.querySelectorAll('.portfolio-detail')

      imgSlide.style.transform = `translateX(calc(${index * -100}% - ${
        index * 2
      }rem))`

      portfolioDetails.forEach((detail) => {
        detail.classList.remove('active')
      })
      portfolioDetails[index].classList.add('active')
    }

    rightArrow.addEventListener('click', () => {
      if (index < 4) {
        index++
        leftArrow.classList.remove('disabled')
      } else {
        index = 5
        rightArrow.classList.add('disabled')
      }
      activePortfolio()
    })

    leftArrow.addEventListener('click', () => {
      if (index > 1) {
        index--
        rightArrow.classList.remove('disabled')
      } else {
        index = 0
        leftArrow.classList.add('disabled')
      }
      activePortfolio()
    })
  }, [])

  return (
    <section className='portfolio'>
      <h2 className='heading'>
        Latest <span>Project</span>
      </h2>
      <div className='portfolio-container'>
        <div className='portfolio-box'>
          <div className='portfolio-detail active'>
            <p className='num'>01</p>
            <h3>FrontEnd Project</h3>
            <p>
              Lorem ipum dolor sit amet consectetur adipisicing elit. Velit
              asperiores natus rerum seape. eum modi assumenda quaerat
              temporibus.{' '}
            </p>
            <div className='tech'>
              <p>HTML5, CSS3, JavaScript</p>
            </div>
            <div className='live-github'>
              <a href='#'>
                <i class='bx bx-arrow-back'></i>
                <span>Live Project</span>
              </a>
              <a href='#'>
                <i class='bx bxl-github'></i>
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>
          <div className='portfolio-detail'>
            <p className='num'>02</p>
            <h3>FullStack Project</h3>
            <p>
              Lorem ipum dolor sit amet consectetur adipisicing elit. Velit
              asperiores natus rerum seape. eum modi assumenda quaerat
              temporibus.{' '}
            </p>
            <div className='tech'>
              <p>MongoDB, Express.js, Node.js, React.js</p>
            </div>
            <div className='live-github'>
              <a href='#'>
                <i class='bx bx-arrow-back'></i>
                <span>Live Project</span>
              </a>
              <a href='#'>
                <i class='bx bxl-github'></i>
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>
          <div className='portfolio-detail'>
            <p className='num'>03</p>
            <h3>FrontEnd Project</h3>
            <p>
              Lorem ipum dolor sit amet consectetur adipisicing elit. Velit
              asperiores natus rerum seape. eum modi assumenda quaerat
              temporibus.{' '}
            </p>
            <div className='tech'>
              <p>React.js, Tailwind CSS</p>
            </div>
            <div className='live-github'>
              <a href='#'>
                <i class='bx bx-arrow-back'></i>
                <span>Live Project</span>
              </a>
              <a href='#'>
                <i class='bx bxl-github'></i>
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>
          <div className='portfolio-detail'>
            <p className='num'>04</p>
            <h3>FullStack Project</h3>
            <p>
              Lorem ipum dolor sit amet consectetur adipisicing elit. Velit
              asperiores natus rerum seape. eum modi assumenda quaerat
              temporibus.{' '}
            </p>
            <div className='tech'>
              <p>MongoDB, Express.js, Angular.js, Node.js</p>
            </div>
            <div className='live-github'>
              <a href='#'>
                <i class='bx bx-arrow-back'></i>
                <span>Live Project</span>
              </a>
              <a href='#'>
                <i class='bx bxl-github'></i>
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>
          <div className='portfolio-detail'>
            <p className='num'>05</p>
            <h3>FrontEnd Project</h3>
            <p>
              Lorem ipum dolor sit amet consectetur adipisicing elit. Velit
              asperiores natus rerum seape. eum modi assumenda quaerat
              temporibus.{' '}
            </p>
            <div className='tech'>
              <p>Vue.js, Bootstrap</p>
            </div>
            <div className='live-github'>
              <a href='#'>
                <i class='bx bx-arrow-back'></i>
                <span>Live Project</span>
              </a>
              <a href='#'>
                <i class='bx bxl-github'></i>
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>
          <div className='portfolio-detail'>
            <p className='num'>06</p>
            <h3>FullStack Project</h3>
            <p>
              Lorem ipum dolor sit amet consectetur adipisicing elit. Velit
              asperiores natus rerum seape. eum modi assumenda quaerat
              temporibus.{' '}
            </p>
            <div className='tech'>
              <p>MongoDB, Express.js, Vue.js, Node.js</p>
            </div>
            <div className='live-github'>
              <a href='#'>
                <i class='bx bx-arrow-back'></i>
                <span>Live Project</span>
              </a>
              <a href='#'>
                <i class='bx bxl-github'></i>
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>
        </div>
        <div className='portfolio-box'>
          <div className='portfolio-course1'>
            <div className='img-slide'>
              <div className='img-item'>
                <img src='images/portfolio1.jpg' alt='' />
              </div>
              <div className='img-item'>
                <img src='images/portfolio2.jpg' alt='' />
              </div>
              <div className='img-item'>
                <img src='images/portfolio3.jpg' alt='' />
              </div>
              <div className='img-item'>
                <img src='images/portfolio4.jpg' alt='' />
              </div>
              <div className='img-item'>
                <img src='images/portfolio5.jpg' alt='' />
              </div>
              <div className='img-item'>
                <img src='images/portfolio6.jpg' alt='' />
              </div>
            </div>
          </div>
          <div className='navigation'>
            <button className='arrow-left disabled'>
              <i class='bx bx-chevron-left'></i>
            </button>
            <button className='arrow-right'>
              <i class='bx bx-chevron-right'></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Portfolio
