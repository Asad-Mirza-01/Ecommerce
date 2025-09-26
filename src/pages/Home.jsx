import React from 'react'
import "./Home.css"
import { products } from '../data'
import Products from '../../components/products/Products'



const Home = () => {

    return (
        <>
            <div>
                <div id="carouselExample" class="carousel slide">
                    <div class="carousel-inner">
                        <div class="carousel-item active">
                            <img src="public\images\01.png" class="d-block w-100 banner-img" alt="..." />
                        </div>
                        <div class="carousel-item">
                            <img src="public\images\02.webp" class="d-block w-100 banner-img" alt="..." />
                        </div>
                        <div class="carousel-item">
                            <img src="public\images\03.webp" class="d-block w-100 banner-img" alt="..." />
                        </div>
                    </div>
                    <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Previous</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Next</span>
                    </button>
                </div>

                <div className="container">
                    <h1 className="text-center mt-5 mb-5">Products</h1>
                    <div className="row">
                        {
                            products.map((p)=>(
                                <div className="col-lg-3 col-sm-6 col-12">
                                    <Products a = {p}/>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>

            
        </>
    )
}

export default Home
