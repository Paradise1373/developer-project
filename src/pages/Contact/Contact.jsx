import './contact.css'

function Contact() {
  return (
    <section className='contact'>
      <div className='contact-container'>
        <div className='contact-box'>
          <h2>Let's Work Together</h2>
          <p className='desc'>
            Lorem ipum dolor sit amet consectetur adipisicing elit. Velit
            asperiores natus rerum seape. eum modi assumenda quaerat temporibus.
          </p>
          <div className='contact-detail'>
            <i class='bx bxs-phone'></i>
            <div className='detail'>
              <p>Phone</p>
              <p>(+12) 345 678 901</p>
            </div>
          </div>
          <div className='contact-detail'>
            <i class='bx bxs-envelope'></i>
            <div className='detail'>
              <p>Email</p>
              <p>youremail@gmail.com</p>
            </div>
          </div>
          <div className='contact-detail'>
            <i class='bx bxs-map'></i>
            <div className='detail'>
              <p>Address</p>
              <p>123 Anywhere Street, Any City</p>
            </div>
          </div>
        </div>
        <div className='contact-box'>
          <form action=''>
            <h2 className='heading'>
              Contact <span>Me!</span>
            </h2>
            <div className='field-box'>
              <input type='text' placeholder='Full Name' required />
              <input type='email' placeholder='Email Address' required />
              <input type='text' placeholder='Phone Number' required />
              <input type='text' placeholder='Email Subject' required />
              <textarea
                name=''
                id=''
                placeholder='Your Message'
                required
              ></textarea>
            </div>
            <button type='submit' className='btn'>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
