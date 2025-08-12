import React from 'react'
import image1 from '../assets/image/burger1.webp'
import image2 from '../assets/image/momos.webp'
import image3 from '../assets/image/pastry.jpeg'
import image4 from '../assets/image/barbeque.webp'

export default function
    () {
    return (
        <div id="carouselExampleFade" className="carousel slide carousel-fade" data-bs-ride="carousel" style={{objectFit:"contain !importent"}}>
            <div className="carousel-inner" id='carousal'>
                <div className="carousel-caption" style={{zIndex:'10'}}>
                    <form className="d-flex">
                        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                        <button className="btn btn-outline-success text-white bg-success" type="submit">Search</button>
                    </form>
                </div>
                <div className="carousel-item active">
                    <img src={image1} height={550} width={300} className="d-block w-100" style={{filter:'brightness(30%)'}} alt="..." />
                </div>
                <div className="carousel-item">
                    <img src={image2} height={550} width={300} className="d-block w-100"style={{filter:'brightness(30%)'}} alt="..." />
                </div>
                <div className="carousel-item">
                    <img src={image3} height={550} width={300} className="d-block w-100"style={{filter:'brightness(30%)'}} alt="..." />
                </div>
                <div className="carousel-item">
                    <img src={image4} height={550} width={300} className="d-block w-100"style={{filter:'brightness(30%)'}} alt="..." />
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    )
}
