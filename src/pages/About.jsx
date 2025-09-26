import React from 'react'
import { products2 } from '../data'
import Products from '../../components/products/Products'

const About = () => {
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-sm-6 col-12 mt-5">
            <h1 className='mt-5'>Our Services</h1>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam beatae harum facere ipsa earum, debitis, tempore exercitationem quia enim eos, a vitae ducimus. Ipsam, laboriosam! Voluptatem, neque! Porro, cumque harum?</p>
          </div>
          <div className="col-sm-6 col-12 mt-5">
            <img style={{ width: "400px", height: "300px", borderRadius: "25px" }} src="/images/home-3.jpg" alt="" />
          </div>
        </div>
      </div>

    <div className="container">
      <div className="row">
        {
          products2.map((p)=>(
            <div className="col-lg-3 col-sm-6 col-12">
              <Products a = {p}/>
            </div>
          ))
        }
      </div>
    </div>

    </>
  )
}

export default About
