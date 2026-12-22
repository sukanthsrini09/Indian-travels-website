import './Hero.css'
function Hero() {
    return (
        <div id="carouselExampleDark" className="carousel carousel-dark slide" data-bs-ride="carousel">
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>
            <div className="carousel-inner">
                <div className="carousel-item active" data-bs-interval="10000">
                    <img src="https://indiatravel.com/wp-content/uploads/2025/03/Taj-Mahal-India-Travel-from-US-UK-CANADA-SINGAOPORE.webp"
                        className="d-block w-100" alt="images" />
                    <div className="carousel-caption">
                        <h1>Explore India with Our Package</h1>
                        <p>Explore India,</p>
                        <p>Festivals & Culture</p>
                        <div className="btn-container">
                            <button className="btn me-2">
                                Contact Us
                            </button>
                            <button className="btn">
                                Packages
                            </button>
                        </div>
                    </div>
                </div>
                <div className="carousel-item" data-bs-interval="2000">
                    <img src="https://indiatravel.com/wp-content/uploads/2025/03/Book-Luxury-Train-of-India.webp"
                        className="d-block w-100" alt="images" />
                    <div className="carousel-caption">
                        <h1>Explore India with Our Package</h1>
                        <p>Experience Luxury Trains of</p>
                        <p> India</p>
                        <div className="btn-container">
                            <button className="btn me-2">
                                Contact Us
                            </button>
                            <button className="btn">
                                Packages
                            </button>
                        </div>
                    </div>
                </div>
                <div className="carousel-item">
                    <img src="https://indiatravel.com/wp-content/uploads/2025/03/Umaid-Bhawan.webp" className="d-block w-100" alt="images" />
                    <div className="carousel-caption">
                        <h1>Explore India with Our Package</h1>
                        <p>Experience Unique & Luxuxy</p>
                        <p>Hotels in India</p>
                        <div className="btn-container">
                            <button className="btn me-2">
                                Contact Us
                            </button>
                            <button className="btn">
                                Packages
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    )
}
export default Hero;