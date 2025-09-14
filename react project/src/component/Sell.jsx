import React from 'react'

export default function Sell() {
  return (
    <>
      <div className='sell_sec1 container-fluid'>
        <div id="carouselExampleRide" className="carousel slide" data-bs-ride="true">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="/sell1.jpg" className="d-block w-100" alt="no" />
            </div>
            <div class="carousel-item">
              <img src="/sell2.jpg" className="d-block w-100" alt="no" />
            </div>
            <div class="carousel-item">
              <img src="/sell3.jpg" className="d-block w-100" alt="no" />
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleRide" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleRide" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
      <div className='sell_sec2'>
        <div className='container'>
          <div className='sec5_cont container mt-5 bg-light p-5'>
            <h2>Enter your car details for a hassle-free experience</h2>
            <div className='row mt-4'>
              <div className='col-lg-4'>
                <input type="text" placeholder='Name' className='form-control' />
              </div>
              <div className='col-lg-4'>
                <input type="email" placeholder='Email Address' className='form-control' />
              </div>
              <div className='col-lg-4'>
                <input type="number" placeholder='Mobile Number' className='form-control sec5_nom' />
              </div>

            </div>
            <div className='row'>
              <div className='col-lg-12 mt-3'>
                <input type="text" placeholder='Regestraiton number' className='form-control' />
              </div>
            </div>

            <div className='row mt-5'>
              <div className='sec5_che col-lg-8'>
                <input type="checkbox" name="" id="" /><span> I authorize Drivex cars private Ltd.
                  or its partners to call me. Please read our Privacy Policy.
                </span>
              </div>
              <div className='col-lg-4'>
                <button className='fs-5 px-5'>Submit</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='sell_sec3 container mt-5'>
        <h2 className='mt-2'>Drivex For Your Car</h2>
        <p>From free home evaluation to complete documentatio drivex takes care of everything.
          1 Watch the videos to know the benefits of selling car at drivex cars.</p>
      </div>
      <div className='sell_sec4 container'>
        <h1>DriveX – Get the Fair Price for Your Used Car</h1>
        <p className='mt-1'>
          DriveX offers you the easiest, most convenient, and the most trustworthy online platform,
          as well as outlets, to help you sell your second hand car. With the True Value Advantage, you can
          be assured of thorough used car evaluation processes that are put in place to ensure that
          you can get the transparent price for your pre-owned cars.</p>
        <p>At DriveX, the process to sell your car starts online as you book an
          evaluation for your pre-owned vehicle. The process for selling a car at DriveX
          is thorough, yet has been kept simple for your convenience. Right from the detailed evaluation of the
          old car and providing a fair and transparent price using an AI-based scientific pricing engine to
          completing the documentation and post-sale formalities - the dedicated relationship officers at
          DriveX take care of everything for you.
        </p>

        <h1>Meet Our AI-Based Scientific Pricing Engine</h1>
        <p>Getting the right price and figuring out how much your car is worth is something that worries
          every person who wants to sell their used car. Offering the right way to sell a car online,
          DriveX promises an easy and completely transparent platform for car owners. Instead of scouring car
          selling websites to guess the value of the second-hand car you want to sell, allow DriveX AI-based,
          scientific pricing engine to provide you with a fair and transparent price for your car!</p>
        <p>When you sell your old car, all you need to do is provide the registration details and
          information about its condition and our pricing engine will do the rest*. The AI-based pricing engine
          assesses market trends in real-time to see price fluctuations in the second-hand car market. Based on
          the market analysis and the condition of your car, its year of manufacture, the number of owners, details
          about the car, like its colour, model, variant, kilometres covered, etc.,
          the pricing engine will return an estimate of the price at which you can sell your old car.</p>
        <p>You can also book an online evaluation before you sell your car.
          Once you do this, the evaluator will visit you for a physical evaluation of the car.
          At DriveX, cars also undergo a digital evaluation on 376 quality checks that cover
          every aspect of the car to offer an accurate estimated value
          when you sell your second-hand car with DriveX.</p>
      </div>
      <div className='sell_5 container'>
        <h2>Frequently asked questions (FAQs)</h2>
        <div className='row mt-5'>
          <div className='col-lg-6'>
            <h5>Where can I get my car evaluated?</h5>
            <p>Experience complete ease when you sell your old car to .
              An online evaluation can be booked with ease using the  DriveX app or website.
              After you submit your details to ‘Request for Evaluation’, you can either go for a doorstep evaluation or
              get your car
              evaluated at the nearest DriveX outlet.</p>
            <h5>What is the procedure to get my car evaluated?</h5>
            <p>You can visit the DriveX website or use the app to book an evaluation online
              to sell your car. What’s more, you can either opt for a doorstep evaluation or get
              it done at your nearest DriveX outlet.</p>
            <h5>What all do you check during a pre-owned car evaluation?</h5>
            <p>DriveX has an exhaustive checklist of 376 quality checkpoints for the
              digital evaluation of pre-owned cars. The evaluation includes a thorough inspection of the exteriors,
              interiors, structural damage, and engine for mechanical wear and tear, and more,
              ensuring you get nothing less than the right way to sell a car.</p>
            <h5>Do I need to pay any additional charges or commissions when getting my car
              evaluated,
              or selling to DriveX?</h5>
            <p>No. You do not need to pay any additional charges or commissions when you get your car
              evaluated or when you sell your
              car at a DriveX outlet.</p>
            <h5>How will you ensure that I am getting the right price?</h5>
            <p>What makes  DriveX the good place to sell a preowned car is our
              transparent pricing process. We utilise an AI-based scientific pricing engine that takes the
              condition of the car, its year of manufacture, model, colour, etc. into consideration and performs a
              real-time assessment of prevalent market trends to monitor price fluctuations and returns an accurate
              estimate for your car’s value. Our digital evaluation process with 376 checkpoints ensures a
              thorough assessment of the car’s condition as well.</p>
          </div>
          <div className='col-lg-6'>
            <h5>How will you ensure that the process is hassle-free?</h5>
            <p>Once you decide to sell your car to DriveX, our professionals evaluate your
              car as per the defined process and our Ai-based pricing engine provides you with a fair and transparent
              price, based on the car’s condition and prevalent market trends. Thereafter, we make the payment in full,
              allowing you to sell your car instantly.</p>
            <h5>What happens to my car once I sell it to DriveX?</h5>
            <p>Once you sell your car to DriveX, it undergoes a stringent quality assessment,
              followed by a refurbishment process, to ensure that it is in top condition.
              After that, it will be put on sale.</p>
            <h5>In how much time will I get my money after selling my car?</h5>
            <p>The payment is made at the earliest** and in full once the seller’s, i.e., your bona fides are verified at
              the RTO.</p>
            <h5>Is it necessary to have valid insurance on my car at the time of selling?</h5>
            <p>Car Insurance is mandated by law. So, when you sell your car, whether it is an old car you have or a
              relatively new one,
              it is always ideal that your car is insured.</p>
            <h5>My car is hypothecated to the bank I took the loan from. Can I still sell it?</h5>
            <p>If your car is hypothecated to the loan providing bank, you can only sell
              the car once you have repaid the loan amount in full
              and received the hypothecation removed.</p>
          </div>
        </div>
        <p>

          *The pricing engine only provides price estimates for DriveX cars. For cars from other brands, users 
          will be required to select their car
          from a drop-down or by entering it if not mentioned in the drop-down.</p>
          <p>**The time frame for payment is provided at the DriveX outlet at the time of dealing.</p>
      </div>
    </>
  )
}
