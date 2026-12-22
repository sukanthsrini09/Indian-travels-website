import { Link } from "react-router-dom"
import './Blogs.css'
import { useState } from "react"

function Blogs() {

    const [visible, setVisible] = useState(9);

    const blogs = [
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/10/Complete-India-Tour_-A-Visual-Journey.png",
            alt: "CIT",
            title: "Complete India Tour: The Ultimate Guide to Exploring India",
            date: "October 22, 2026 /",
            description: "India rarely fits into a single sentence. In one trip, you can watch sunrise over the Taj Mahal, bargain in..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/10/Hornbill-Festival-Travel-Guide.png",
            alt: "CIT",
            title: "Hornbill Festival for Foreigners: Permits, Visa and Essential Travel Tips",
            date: "October 16, 2026 /",
            description: "Every December, Nagaland’s hills fill with log-drum rhythms, warrior chants and the smell of woodfire cooking. If you hold a..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/10/India-Vacation-Dreams-at-the-Taj-Mahal.png",
            alt: "CIT",
            title: "India Vaccation packages From USA: discoverthe best of India",
            date: "October 15, 2026 /",
            description: "A flight from New York, Chicago, or San Francisco to Delhi is a long one, so it pays to plan..."
        },


        {
            image: "https://indiatravel.com/wp-content/uploads/2026/10/Gemini_Generated_Image_tosobztosobztoso-scaled.png",
            alt: "CIT",
            title: "Hornbill Festival 2026: Complete Travel Guide to Nagaland",
            date: "October 13, 2026 /",
            description: "Set amidst the mist-clad hills of Northeast India, the Hornbill Festival 2026 is one of the subcontinent’s most celebrated cultural..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/10/Khajjiar-Travel-Guide-Panorama.png",
            alt: "CIT",
            title: "Complete India Tour: The Ultimate Guide to Exploring India",
            date: "October 12, 2026 /",
            description: "Khajjiar is a forest-ringed meadow in Himachal Pradesh, about 24 km from Dalhousie. Visit between March and June or September..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/10/ChatGPT-Image-Oct-9-2026-11_56_30-AM.png",
            alt: "CIT",
            title: "Complete India Tour: The Ultimate Guide to Exploring India",
            date: "October 9, 2026 /",
            description: "Tucked into the western Himalayas in northern India, Himachal Pradesh packs pine forests, apple orchards, snow-capped ridges, and centuries-old temples..."
        },


        {
            image: "https://indiatravel.com/wp-content/uploads/2026/10/4a89e4ae-cec9-49b0-bc7b-37d03484091e.png",
            alt: "CIT",
            title: "Best Places to Visit in Punjab, India: Top Attractions & Travel Guide",
            date: "October 7, 2026/",
            description: "Punjab sits in northwest India along the Pakistan border, and it is the birthplace of Sikhism. If you are researching..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/10/ChatGPT-Image-Oct-6-2026-02_14_07-PM.png",
            alt: "CIT",
            title: "Best Places to Visit in Delhi: Top Attractions & Things to Do",
            date: "October 6, 2026/",
            description: "Delhi served as a capital for many dynasties, and each one left landmarks that still stand: Mughal forts and mosques..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-28-2026-12_52_16-PM.png",
            alt: "CIT",
            title: "Best Time to Visit Leh Ladakh: A Month-by-Month Guide for International Tourists",
            date: "September 28, 2026/",
            description: "Summer, from June to September, is the best time to visit Leh Ladakh for most first-time foreign visitors. Ladakh is..."
        },


        {
            image: "https://indiatravel.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-24-2026-02_17_47-PM.png",
            alt: "CIT",
            title: "Why Is Hornbill Festival Celebrated in Nagaland? History & Cultural Significance",
            date: "September 24, 2026/",
            description: "Why Hornbill Festival is celebrated comes down to one central purpose: giving Nagaland’s many Naga communities a shared platform to..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-21-2026-12_31_51-PM.png",
            alt: "CIT",
            title: "Best National Parks in India: Complete Wildlife Safari Guide",
            date: "September 21, 2026/",
            description: "The best national parks in India for first-time visitors are Ranthambore, Bandhavgarh, Jim Corbett, Kaziranga and Gir. They offer reliable..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-18-2026-12_31_27-PM.png",
            alt: "CIT",
            title: "Why Is Diwali Celebrated in India? History, Meaning & Traditions",
            date: "September 18, 2026/",
            description: "Around Diwali, visitors to India may see balconies lined with clay lamps, colorful rangoli at doorways, busy sweet shops, flower...."
        },


        {
            image: "https://indiatravel.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-15-2026-04_36_10-PM.png",
            alt: "CIT",
            title: "15 Best Places to Visit in India in Winter for International Travelers",
            date: "September 15, 2026/",
            description: "If you are planning your first trip to India, winter is one of the most rewarding seasons for exploring many..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-15-2026-12_26_56-PM.png",
            alt: "CIT",
            title: "Why Is Holi Celebrated in India? History, Meaning & Traditions",
            date: "September 15, 2026/",
            description: "Every spring, India comes alive with clouds of pink, yellow, green, red, and blue as people gather in streets, homes,..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/09/Featured-Image-6.png",
            alt: "CIT",
            title: "Holi in India: A First-Time Visitor’s Complete Guide",
            date: "September 9, 2026/",
            description: "Holi in India is a colorful spring festival celebrated mainly in March, where people throw colored powder and water at..."
        },



        {
            image: "https://indiatravel.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-7-2026-04_21_06-PM.png",
            alt: "CIT",
            title: "Is Holi Safe for Foreigners? A Complete Guide to Celebrating Safely in India",
            date: "September 7, 2026/",
            description: "Yes, Holi is generally safe for foreigners when you take basic precautions. Stick to organized celebrations, travel with a group..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/09/Featured-Image-4.png",
            alt: "CIT",
            title: "Rajasthan for American Travelers: What to Know Before You Go",
            date: "September 5, 2026/",
            description: "Rajasthan is one of the best places in India for American travelers who want to experience historic forts, royal palaces,..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/09/Featured-Image-3.png",
            alt: "CIT",
            title: "UNESCO World Heritage Sites in India: Your Complete Travel Guide",
            date: "September 1, 2026/",
            description: "India has 45 UNESCO World Heritage Sites as of 2026 37 cultural, 7 natural, and 1 mixed. These sites span..."
        },



        {
            image: "https://indiatravel.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-28-2026-04_30_45-PM.png",
            alt: "CIT",
            title: "What Should You Know Before Your First Trip to India?",
            date: "August 28, 2026/",
            description: "Your first trip to India requires an e-Visa (applied online before departure), up-to-date vaccinations recommended by the CDC, and a..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/08/Featured-Image-2.png",
            alt: "CIT",
            title: "Diwali in India 2026: Complete Travel Guide for American & Canadian Travelers",
            date: "August 22, 2026/",
            description: "Traveling to India during Diwali offers something a regular sightseeing itinerary cannot: the chance to see cities, markets, temples and..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/08/Featured-Image-1.png",
            alt: "CIT",
            title: "Amritsar Travel Guide: Golden Temple & Beyond",
            date: "August 20, 2026/",
            description: " Amritsar is one of North India’s most rewarding cultural destinations. Two full days are enough to experience the Golden Temple,..."
        },



        {
            image: "https://indiatravel.com/wp-content/uploads/2026/08/image-14.webp",
            alt: "CIT",
            title: "Holi, Diwali & Beyond: Planning Your Trip Around India’s Greatest Festivals",
            date: "August 5, 2026/",
            description: "There are places you visit for the scenery. There are places you visit for the food. And then there’s India..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/07/image-8.webp",
            title: "Solo Female Travel in India: Safety, Routes & What Nobody Tells You",
            date: "July 31, 2026/",
            description: "Let’s get the uncomfortable part out of the way first. If you Google solo female travel India you’ll find two..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/07/7-India-Tours-That-Go-Beyond-the-Golden-Triangle-Routes-Most-Tourists-Miss.webp",
            alt: "CIT",
            title: "7 India Tours That Go Beyond the Golden Triangle Routes Most Tourists Miss",
            date: "July 29, 2026/",
            description: "Here’s the thing about India’s Golden Triangle: it deserves every bit of its fame. Delhi’s chaotic old lanes, the Taj..."
        },



        {
            image: "https://indiatravel.com/wp-content/uploads/2026/07/Featured-Image-3.png",
            alt: "CIT",
            title: "Is India Worth Visiting? 15 Reasons Americans Are Choosing India in 2026",
            date: "July 22, 2026/",
            description: "Is india worth visiting for americans?. Every year, millions of American travelers pull up Google and type the same question:..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/07/image-14.webp",
            alt: "CIT",
            title: "Buddhist Pilgrimage Circuit in India — The Complete Path of Buddha",
            date: "July 18, 2026/",
            description: "The Buddha himself said there are four sites that every committed dharma practitioner should visit in their lifetime: Lumbini, where..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/07/Featured-Image-2-1-1.webp",
            alt: "CIT",
            title: "Yoga Retreats in India for Beginners: What Korean Travelers Should Know",
            date: "July 16, 2026/",
            description: "India is where yoga began — and practicing it here feels entirely different from a studio session in Seoul or..."
        },



        {
            image: "https://indiatravel.com/wp-content/uploads/2026/06/Explore-the-15-best-places-to-visit-in-Wayanad-%E2%80%94-from-Chembra-Peak-to-Edakkal-Caves.-A-real-travellers-guide-with-tips-entry-fees-best-time-to-visit.jpg",
            alt: "CIT",
            title: "Places to Visit in Wayanad: 15 Must-See Destinations",
            date: "June 2, 2026/",
            description: "There’s a moment, somewhere on the Thamarassery Churam road, when the plains of Kozhikode disappear behind you and the mist..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/06/Featured-Image-8.webp",
            alt: "CIT",
            title: "Top 3 Indian Heritage Festival Experiences That Showcase India’s Tribal Culture",
            date: "June 1, 2026/",
            description: "India is a land of ancient traditions, spiritual diversity, and vibrant communities, but beyond the mainstream celebrations lies a deeper..."
        },
        {
            image: "https://indiatravel.com/wp-content/uploads/2026/05/Explore-the-best-places-to-visit-in-Dharamshala-Himachal-Pradesh-%E2%80%94-from-Triund-Trek-McLeod-Ganj-to-Kangra-Fort.webp",
            alt: "CIT",
            title: "Places to Visit in Dharamshala",
            date: "May 6, 2026/",
            description: "Nestled at 1,457 metres in the breathtaking Kangra Valley of Himachal Pradesh, Dharamshala is one of India’s most captivating hill..."
        },





    ]

    return (
        <>
            <div className="Blog-head">
                <img src="https://indiatravel.com/wp-content/uploads/2025/05/Heritage-Hotels.jpeg" alt="EOI" />
                <div className="Blog-caption">
                    <span className="span1">Experiences  </span>
                    <span>-</span>   
                    <span className="span2"> of India</span>
                </div>
            </div>

            <section className="blog-cards">
                <div className="container">
                    <div className="row">

                        {blogs.slice(0, visible).map((blog, index) => (
                            <div className="col-md-4 col" key={index}>
                                <img src={blog.image} alt={blog.alt} />

                                <h4>{blog.title}</h4>

                                <span>{blog.date} </span>

                                <p>
                                    {blog.description}
                                    <br />
                                    <Link to="#" className="link">
                                        Read More
                                    </Link>
                                </p>
                            </div>
                        ))
                        }
                    </div>

                    <div className="container-btn">
                        {visible < blogs.length && (
                            <button
                                className="load-more-btn"
                                onClick={() => setVisible(visible + 3)}>
                                Load More
                            </button>
                        )}
                    </div>

                </div>
            </section>
        </>
    )
}
export default Blogs