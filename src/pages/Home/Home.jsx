import './home.css'

function Home() {
  return (
    <section className='home'>
      <div className='home-detail'>
        <h1>Lucius Alberto</h1>
        <h2>
          I'm a {''}
          <span data-text='Coder'>Coder</span>
          {/* <span className='--i:3' data-text='YouTuber'>
            YouTuber
          </span>
          <span className='--i:2' data-text='Blogger'>
            Blogger
          </span>
          <span className='--i:1' data-text='Designer'>
            Designer
          </span> */}
        </h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo rem
          nulla sunt, dolores quo sint nobis autem magnam at, cupiditate id
          sapiente necessetatibus, reprehenderit animi alias dolore obcaecati
          fugit expedita.{' '}
        </p>
        <div className='btn-sci'>
          <a href='#' className='btn'>
            Download CV
          </a>
          <div className='sci'>
            <a href='http://'>
              <i class='bx bxl-github'></i>
            </a>
            <a href='http://'>
              <i class='bx bxl-linkedin'></i>
            </a>
            <a href='http://'>
              <i class='bx bxl-discord-alt'></i>
            </a>
            <a href='http://'>
              <i class='bx bxl-youtube'></i>
            </a>
          </div>
        </div>
      </div>
      <div className='home-img'>
        <div className='img-box'>
          <div className='img-item'>
            <img src='images/home.png' alt='' />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
