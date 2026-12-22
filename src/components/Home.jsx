import * as SlickModule from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import './Home.css'
import { Link } from "react-router-dom";
const SlickSlider = SlickModule.default.default;


function Home(){

    const cardones = [
        {
            image : "https://indiatravel.com/wp-content/uploads/2025/03/Golden-Triangle-Tour.webp",
            title : "Taj Mahal",
            subtitle : "Golden Triangle Tour"
        },
        {
            image : "https://indiatravel.com/wp-content/uploads/2025/03/Ladakh-Tour-India-Tour-India-Travel.webp",
            title : "Ladakh",
            subtitle : "A Piece of Moon"
        },
        {
            image : "https://indiatravel.com/wp-content/uploads/2025/03/Kerala-Tour-India-Tour-India-Travel.webp",
            title : "Kerala",
            subtitle : "Splendour of Kerala"
        },
         {
            image : "https://indiatravel.com/wp-content/uploads/2025/03/Complete-India-Tour.webp",
            title : "India Gate",
            subtitle : "Complete India Tour"
        },
         {
            image : "https://indiatravel.com/wp-content/uploads/2025/09/Panj-Takht-Sahib-Yatra.webp",
            title : "Panj Takht Sahip",
            subtitle : "Panj Takht Sahip"
        },
         {
            image : "https://indiatravel.com/wp-content/uploads/2025/03/Rajasthan-Tour-India-Tour-and-India-Travel.webp",
            title : "Rajasthan",
            subtitle : "Magical Rajasthan"
        },
         {
            image : "https://indiatravel.com/wp-content/uploads/2025/03/Karnataka-Tour-India-Tour-India-Travel.webp",
            title : "Karnataka",
            subtitle : "Karnataka"
        },
         {
            image : "https://indiatravel.com/wp-content/uploads/2025/07/Meghalaya-Tour-packages-India-travel.webp",
            title : "Maghalaya",
            subtitle : "Meghalaya"
        }

    ];

    const settingone = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: false,
    arrows: false,

    responsive: [
        {
            breakpoint: 992,
            settings: {
                slidesToShow: 3,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1
            }
        }
    ]
};


const cardtwos = [
    {
        image : "https://indiatravel.com/wp-content/uploads/2025/03/Maharajas-Express-Train-in-India.webp",
        title : "Maharaja's Express",
        subtitle : "Maharaja's Express"
    },
     {
        image : "https://indiatravel.com/wp-content/uploads/2025/03/Deccan-Odyssey-Train-in-India.webp",
        title : "Deccan Odyssey",
        subtitle : "Deccan Odyssey"
    },
     {
        image : "https://indiatravel.com/wp-content/uploads/2025/03/The-Golden-Chariot-Train.webp",
        title : "The Golden Chariot",
        subtitle : "The Golden Chariot"
    },
     {
        image : "https://indiatravel.com/wp-content/uploads/2025/03/Palace-on-Wheels-Train-in-India.webp",
        title : "Palace on Wheels",
        subtitle : "Palace on  Wheels"
    },  
    {
        image : "https://indiatravel.com/wp-content/uploads/2025/03/Deccan-Odyssey-Train-in-India.webp",
        title : "Deccan Odyssey",
        subtitle : "Deccan Odyssey"
    },
    
];

const settingtwo = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: false,
    arrows: false,
    waitForAnimate: false,

    responsive: [
        {
            breakpoint: 992,
            settings: {
                slidesToShow: 3,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1
            }
        }
    ]
};


   const cardthrees = [
    {
        image : "https://indiatravel.com/wp-content/uploads/2025/04/Darjeeling-best-places-to-visit-in-india.webp",
        title : "Darjeeling",
        subtitle : "Darjeeling",
    },
      {
        image : "https://indiatravel.com/wp-content/uploads/2025/04/Gangtok-best-places-to-visit-in-india.webp",
        title : "Gangtok",
        subtitle : "Gangtok",
    },
      {
        image : "https://indiatravel.com/wp-content/uploads/2025/04/Pelling-best-places-to-visit-in-india.webp",
        title : "Pelling",
        subtitle : "Pelling",
    },
      {
        image : "https://indiatravel.com/wp-content/uploads/2025/04/Udaipur-best-places-to-visit-in-india.webp",
        title : "Udaipur",
        subtitle : "Udaipur",
    },
      {
        image : "https://indiatravel.com/wp-content/uploads/2025/04/Rishikesh-best-places-to-visit-in-india.webp",
        title : "Rishikesh",
        subtitle : "Rishikesh",
    },
      {
        image : "https://indiatravel.com/wp-content/uploads/2025/07/Tawang-Arunachal-Pradesh-1.webp",
        title : "Tawang",
        subtitle : "Tawang",
    }
   ];


   const settingthree = {
     dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: false,
    arrows: false,

    responsive: [
        {
            breakpoint: 992,
            settings: {
                slidesToShow: 3,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1
            }
        }
    ]
};


const legacys = [
      {
    review:
      "India Travel smoothly arranged a lovely 10 day trip for my husband and me to the 25th annual Hornbill Festival in Nagaland, India",
    name: "Sheila Mahoney",
  },
  {
    review:
      'It was our first visit in India. India Travels organized our trip "golden triangle" perfectly. It was a good choice of places and hotels',
    name: "Annette Krause-Thiel",
  },
  {
    review:
      "We took a tour of Northern India through India Travels in 2023. It was memorable. India travel team of Meenakshi, Vikas and Devesh.",
    name: "Deepak Kalyan",
  },
  {
    review:"Perfect agency for perfect expedition! Great Service with nice and dedeicated people! I recommend to everybody!",
    name: "Ondrej Michalec",
  },
  {
    review : "We contact India Travel agency to trek in Ladakh region. The agency fully met our Expectation",
    name : "Davide Mao",
  }
];

const hapcus = {    
    dots:false,
    infinite:true,
    speed:700,
    slidesToShow:3,
    slidesToScroll:1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: false,
    arrows: false,

    responsive: [
        {
            breakpoint: 992,
            settings: {
                slidesToShow: 3,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1
            }
        }
    ]
}



    return(
        <>
        <section className="tour-Cards">
            <h2>Most <span className='PT'> Popular Tour </span> of India</h2>

            <SlickSlider {...settingone}>
                {cardones.map((cardone,index)=>(
                    <div className="tour-slide" key={index}>
                        <Link to="#">
                        <div className="tour-card"> 
                            <img src={cardone.image} alt={cardone.title} />
                        </div>
                        </Link>

                    </div>
                ))}
            </SlickSlider>
        </section>




        <div className="OFP">
    <div className="OFP-head">
    <h2>Our <span className='PT'>   Featured        Program</span>    of the month</h2>
    </div>

    <div id="carouselExampleSlidesOnly" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
        <Link to="#">
      <img src="https://indiatravel.com/wp-content/uploads/2025/07/Leh-Ladakh-Tour-Package.jpg" className="d-block OFP-carousel" alt="Ladakh"/>
    </Link>
    </div>
    <div className="carousel-item">
        <Link to="#">
      <img src="https://indiatravel.com/wp-content/uploads/2025/07/Untitled-design-2025-07-17T165031.342.jpg" className="d-block OFP-carousel" alt="Rajasthan"/>
     </Link>    
    </div>
    <div className="carousel-item">
        <Link to="#">
      <img src="https://indiatravel.com/wp-content/uploads/2025/04/Chardham-Yatr.webp" className="d-block OFP-carousel" alt="Chardham Yatra"/>
        </Link>
    </div>
  </div>
</div>
</div>



 <section className="tour-Cards">
            <h2>Experience <span className='PT'> Luxury Trains </span> in India</h2>

            <SlickSlider {...settingtwo}>
                {cardtwos.map((cardtwo,index)=>(
                    <div className="tour-slide" key={index}>
                        <Link to = "#">
                        <div className="tour-card"> 
                            <img src={cardtwo.image} alt={cardtwo.title} />
                        </div>
                        </Link>

                    </div>
                ))}
            </SlickSlider>
        </section>



         <section className="tour-Cards">
            <h2>Recommended <span className='PT'>   Destinations </span>    of the month</h2>

            <SlickSlider {...settingthree}>
                {cardthrees.map((cardthree,index)=>(
                    <div className="tour-slide" key={index}>
                        <Link to="#">
                        <div className="tour-card"> 
                            <img src={cardthree.image} alt={cardthree.title} />
                        </div>
                        </Link>

                    </div>
                ))}
            </SlickSlider>
        </section>



<section className="LHC">
    <h1>A Legacy of <span>Happy Customer</span></h1>
    <p>Creating unforgettable journeys that turn travelers into lifelong storytellers</p>


 <SlickSlider {...hapcus}>
                {legacys.map((legacy,index)=>(
                        <div className="card">
                             <p>{legacy.review}</p>
                             <h6>{legacy.name}</h6>
                            </div>
                ))}
            </SlickSlider>
</section>



                <section className="OLTS">
                    <h1>Our Latest Travel Stories</h1>
                    <div className="OLTS-card">
                        <div className="OLTS-one">
                            <Link to="#">
                            <img src="https://indiatravel.com/wp-content/uploads/2026/10/Hornbill-Festival-Travel-Guide-1024x591.png" alt="Hornbill"/>
                            </Link>
                            <p><i className="bi bi-calendar4-week"></i><span>   October 16, 2026    </span><i className="bi bi-wechat"></i>  0   </p>
                            <Link to="#">
                            <h2>Hornbill Festival for Foreigners: Permits, Visa and Essential Travel Tips</h2>
                            </Link>
                            <hr/>
                            <Link to="#" >Blogs</Link>
                        </div>
                        <div className="OLTS-one">
                            <Link to="#">
                            <img src="https://indiatravel.com/wp-content/uploads/2026/10/India-Vacation-Dreams-at-the-Taj-Mahal-1024x591.png" alt="India Vacation"/>
                            </Link>
                            <p><i className="bi bi-calendar4-week"></i><span>   October 15, 2026    </span><i className="bi bi-wechat"></i>  0   </p>
                            <Link to="#">
                            <h2>India Vacation Packages from USA: Discover the Best of India</h2>
                            </Link>
                            <hr/>
                            <Link to="#" >Blogs</Link>
                        </div>
                        <div className="OLTS-one">
                            <Link to="#">
                            <img src="https://indiatravel.com/wp-content/uploads/2026/10/Gemini_Generated_Image_tosobztosobztoso-1024x590.png" alt="Hornbill"/>
                            </Link>
                            <p><i className="bi bi-calendar4-week"></i><span>   October 13, 2026    </span><i className="bi bi-wechat"></i>  0   </p>
                            <Link to="#">
                            <h2>Hornbill Festival 2026: Dates, Tickets, Schedule and Complete Guide</h2>
                            </Link>
                            <hr/>
                            <Link to="#" >Blogs</Link>
                        </div>
                    </div>
                </section>
        </>
    )



}
export default Home;