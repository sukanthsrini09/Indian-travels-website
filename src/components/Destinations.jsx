import { Link } from 'react-router-dom';
import './Destinations.css';

function Destionations() {
    return (
        <>
            <div className="Destin-head">
                <img src="https://indiatravel.com/wp-content/uploads/2025/04/Gangtok-Darjeeling-Tour-Packages.webp" className="Desti-image" alt="Road Image" />
                <div className="img-caption">
                    <span className='best'>Best</span>
                    <span className='TD-pink'>Tour Destination</span>
                    <span className='of-white'> of India</span>
                </div>
            </div>

            <div className="img-cards">
                <div className="container">
                    <div className="row">
                        <div className="col">
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Agra-imghh.jpg' className='card-img' alt='Taj Mahal' />
                                <h1>Agra</h1>
                            </Link>
                            <p>Agra is home to the beautiful Taj Mahal. On your visit to Agra, also visit Agra Fort, Fatehpur Sikri and Sikandra.</p>
                        </div>

                        <div className="col">
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Alleppey-Imghh.png' className='card-img' alt='Alleppey' />
                                <h1>Alleppey</h1>
                            </Link>
                            <p>Alleppey is the hub for backwater tourism in Kerala. House boats locally called “kettuvallam” are available on hire on a daily basis</p>
                        </div>
                        <div className="col">
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Amritsar-imghh.jpg' className='card-img' alt='Amritsar' />
                                <h1>Amritsar</h1>
                            </Link>
                            <p>Amritsar, Punjab’s biggest city was the center of celebrations of the 400th anniversary (Parkash Utsav) of the installation of the Guru Granth Sahib</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Auli-imghh.jpg' className='card-img' alt='Auli'></img>
                                <h1>Auli</h1>
                            </Link>
                            <p>Auli is a part of the Garhwal mountain range. It lies about 15 km/9 miles from Joshmath on the Badrinath Pilgrimage route just beyond Rishikesh.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2026/04/400-X-300-7.webp' className='card-img' alt='Ayodhya'></img>
                                <h1>Ayodhya</h1>
                            </Link>
                            <p>Ayodhya is one of the most sacred cities in India, located on the banks of the Saryu River in Uttar Pradesh. Known as the birthplace of Lord Ram, it is a major pilgrimage destination filled with temples, ghats, and deep spiritual significance.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Bikaner-Imghh.jpg' className='card-img' alt='Bikaner'></img>
                                <h1>Bikaner</h1>
                            </Link>
                            <p>Bikaner is a prominent city of Rajasthan and is in the heart of the Thar Desert. It is famed for its architectural excellence</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/chhattisgarh-imgg0.jpg' className='card-img' alt='Chattisgarh'></img>
                                <h1>Chattisgarh</h1>
                            </Link>
                            <p>Chattisgarh is the state in Central India, endowed with a rich cultural heritage and attractive natural diversit also known land of waterfalls</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-24-2026-02_28_18-PM.png' className='card-img' alt='Tirupati'></img>
                                <h1>Tirupati</h1>
                            </Link>
                            <p>Tirupati, one of India’s most sacred pilgrimage destinations, famous for the Sri Venkateswara Temple. Experience its spiritual atmosphere, ancient temples, scenic hills, and rich cultural heritage. </p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Chennai-Imghh.png' className='card-img' alt='Chennai'></img>
                                <h1>Chennai</h1>
                            </Link>
                            <p>Chennai, the first city of the south, and capital of Tamil Nadu widely known as Madras till 1996, has a rich tradition and civilisation</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Chittorgarh.jpg' className='card-img' alt='Chittorgarh'></img>
                                <h1>Chittorgarh</h1>
                            </Link>
                            <p>Lying on the Berach River, Chittaurgarh is a city and municipality in Rajasthan state of western India.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2026/05/400-X-300-13.webp' className='card-img' alt='Dharamshala'></img>
                                <h1>Dharamshala</h1>
                            </Link>
                            <p>Visit Dharamshala for serene mountain views, Tibetan culture, and peaceful monasteries. Don’t miss the iconic HPCA Stadium, set against the stunning Himalayan backdrop.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Jim-Corbett-National-Park-imghh.jpg' className='card-img' alt='Corbett National Park'></img>
                                <h1>Corbett National Park</h1>
                            </Link>
                            <p>The oldest national park in India, established in 1936. Located in the Nainital district of Uttarakhand, it is India’s first national park</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2024/08/Darjeeling-train-toy.webp' className='card-img' alt='Darjeeling'></img>
                                <h1>Darjeeling</h1>
                            </Link>
                            <p>Explore the enchanting beauty of Darjeeling with its breathtaking views, iconic toy train rides, lush tea gardens, and vibrant local culture.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/New-Delhi-imghh.jpg' className='card-img' alt='Delhi'></img>
                                <h1>Delhi</h1>
                            </Link>
                            <p>The capital city of India, Delhi, can be labeled as a cultural melting pot where diverse Indian cultures dwell together.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2023/10/Untitled-design-12-1.jpg' className='card-img' alt='Gangtok'></img>
                                <h1>Gangtok</h1>
                            </Link>
                            <p>Gangtok is the beautiful capital city of Sikkim. A Buddhist haven, Gangtok is wreathed with fluffy clouds and surrounded by majestic snow-capped mountains.</p>
                        </div>
                    </div>


                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Goa-Travel.jpg' className='card-img' alt='Goa'></img>
                                <h1>Goa</h1>
                            </Link>
                            <p>Goa is popular world-over for its beach trance parties, especially on the Anjuna beach. The beach is a major attraction for vacationers</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Gulmarg-imghh.jpg' className='card-img' alt='Gulmarg'></img>
                                <h1>Gulmarg</h1>
                            </Link>
                            <p>A beautiful meadow nestled among the mountains of Kashmir is 50 km (30 miles) from Srinagar, at an altitude of 2730 meters (9000 feet).</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Jaipur.jpg' className='card-img' alt='Jaipur'></img>
                                <h1>Jaipur</h1>
                            </Link>
                            <p>Built by the warrior-astronomer Raja Sawai Jai Singh II in 1727. Jaipur is a charming place, which dazzles the eye of tourist</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Jaisalmer-imgh.jpg' className='card-img' alt='Jaisalmer'></img>
                                <h1>Jaisalmer</h1>
                            </Link>
                            <p>In Rajasthan’s Thar Desert, lies the golden city of Jaisalmer which reminds one excerpt from the Arabian Nights tales.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Jodhpur.jpg' className='card-img' alt='Jodhpur'></img>
                                <h1>Jodhpur</h1>
                            </Link>
                            <p>Jodhpur Jodhpur, in Rajasthan, is known for its rich culture, history, and heritage. This popular tourist destination is also known as the Blue City</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Kalimpong.jpg' className='card-img' alt='Kalimpong'></img>
                                <h1>Kalimpong</h1>
                            </Link>
                            <p>Kalimpong is a bustling town in the northern part of West Bengal. Apart from being a busy business hub, educational institutions</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2024/01/1-2.webp' className='card-img' alt='Katra'></img>
                                <h1>Katra</h1>
                            </Link>
                            <p>Katra is a town situated in the Trikuta Mountains of the Indian state of Jammu and Kashmir. Starting point for Vaishno Devi,</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2024/09/Khajjiar-Tour-2.webp' className='card-img' alt='Khajjiar'></img>
                                <h1>Khajjiar</h1>
                            </Link>
                            <p>Khajjiar, known as the "Mini Switzerland of India," is a picturesque hill station in Himachal Pradesh</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Khajuraho.jpg' className='card-img' alt='Khajuraho'></img>
                                <h1>Khajuraho</h1>
                            </Link>
                            <p>The 9th to 12th century temples of Khajuraho is the evidences of the architectural geniuses during the times of Chandela dynasty.</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Kochi-Imghh.png' className='card-img' alt='Kochi'></img>
                                <h1>Kochi</h1>
                            </Link>
                            <p>Formerly, Cochin, was the centre of Indian spice trade for many centuries, and was known to the Yavanas (Greeks) as well as Romans</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2024/09/Kolkata-Tour-Package-4.webp' className='card-img' alt='Kolkata'></img>
                                <h1>Kolkata</h1>
                            </Link>
                            <p>Kolkata, the "City of Joy," is a vibrant blend of rich history, colonial architecture, cultural festivals, and a bustling artistic spirit.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Kovalam-Imghh.png' className='card-img' alt='Kovalam'></img>
                                <h1>Kovalam</h1>
                            </Link>
                            <p>A beach town by the Arabian Sea in Thiruvananthapuram city, Kerala, India . It is Kerala’s most famous tourist attraction, India’s most famous beach.</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2024/03/Kavaratti-Island-Lakshadweep.webp' className='card-img' alt='Lakshadweep'></img>
                                <h1>Lakshadweep</h1>
                            </Link>
                            <p>Lakshadweep is an Indian union territory with 36 islands in the Laccadive Sea in the Arabian Sea.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Leh-imghh.jpg' className='card-img' alt='Leh'></img>
                                <h1>Leh</h1>
                            </Link>
                            <p>Leh is a District located in the Indian state of Jammu and Kashmir. The largest town of Ladakh, Leh boasts of a nine-storey palace</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Madurai-Imghh-.png' className='card-img' alt='Madurai'></img>
                                <h1>Madurai</h1>
                            </Link>
                            <p>Madurai is one of the oldest Indian cities with deep-rooted ancient heritage and culture</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Mahabalipuram-Imghh.png' className='card-img' alt='Mahabalipuram'></img>
                                <h1>Mahabalipuram</h1>
                            </Link>
                            <p>Mahabalipuram, located around 60 km away from Chennai in Tamil Nadu, is known as the City of Temples.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2024/01/Manali-India.webp' className='card-img' alt='Manali'></img>
                                <h1>Manali</h1>
                            </Link>
                            <p>Explore Manali, India with our Manali Travel Tip and Guide. Plan your Manali and India vacations with India Travel.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Mandawa.jpg' className='card-img' alt='Mandawa'></img>
                                <h1>Mandawa</h1>
                            </Link>
                            <p>Mandawa is a picturesque town occupying the heart of the Shekhawati region of Rajasthan. Visit this place and you will be reminded</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Marari-beach-Imghh.png' className='card-img' alt='Marari'></img>
                                <h1>Marari</h1>
                            </Link>
                            <p>Upon reaching Kerala, if you ever wish to spend some time in solace, by the beach, then make your way to the Marari Beach town, located in the Alappuzha district</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Mumbai.jpg' className='card-img' alt='Mumbai'></img>
                                <h1>Mumbai</h1>
                            </Link>
                            <p>Mumbai, is the capital city of the Indian state of Maharashtra. lies on the west coast of India and has a deep natural harbour.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Munnar-Imghh.png' className='card-img' alt='Munnar'></img>
                                <h1>Munnar</h1>
                            </Link>
                            <p>Munnar is the queen of hill stations located at the confluence of three mountain streams namely, Mudrapuzha, Nallathanni and Kundala.</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Nubra-Valley-imghh.jpg' className='card-img' alt='Nubra Valley'></img>
                                <h1>Nubra Valley</h1>
                            </Link>
                            <p>Situated north of Leh across the Khardung La Pass, Nubra Valley is a true adventurous destination. Nubra is a high altitude cold desert</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/orchha-image-1.jpg' className='card-img' alt='Orchha'></img>
                                <h1>Orchha</h1>
                            </Link>
                            <p>A town in Tikamgarh district of Madhya Pradesh state, India. Orcha combines the architectural beauty of a medieval town+</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Pangong-tso-imghh.jpg' className='card-img' alt='Pangong Tso'></img>
                                <h1>Pangong Tso</h1>
                            </Link>
                            <p>Situated at a height of about 4,350 m, the 6 km long and 130 km wide Lake is bisected by the International border between China and India.</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Pelling-Imghh.png' className='card-img' alt='Pelling'></img>
                                <h1>Pelling</h1>
                            </Link>
                            <p>A tiny but heavenly-beautiful town nestled in the interiors of Sikkim, Pelling is perhaps the second most popular destination in Sikkim</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Periyar-National-Park-Imghh.png' className='card-img' alt='Periyar'></img>
                                <h1>Periyar</h1>
                            </Link>
                            <p>Titled as ‘God’s own country’, Kerala, best known for the beautiful backwaters, waterfalls, the rich flora and fauna attract visitors</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2024/04/Pune-India-1024x768.webp' className='card-img' alt='Pune'></img>
                                <h1>Pune</h1>
                            </Link>
                            <p>Pune has earned its name for its deep-rooted history, culture, and academic facilities. One of the names of the “Oxford of the East" in Pune is due to the presence of several distinguished educational and scientific institutions.</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Rameswaram-Imghh.png' className='card-img' alt='Rameswaram'></img>
                                <h1>Rameswaram</h1>
                            </Link>
                            <p>Rameswaram is a town in the South Indian state of Tamil Nadu, a major pilgrimage centre. It is believed that those who go to Varanasi</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Ranthambore-Imghh.png' className='card-img' alt='Ranthambore National Park'></img>
                                <h1>Ranthambore National Park</h1>
                            </Link>
                            <p>Famous for the iconic Ranthambore National park, the terrain of Ranthambore features a blend of lush forests and mighty hills.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2025/03/Rishikesh-Tour.webp' className='card-img' alt='Rishikesh'></img>
                                <h1>Rishikesh</h1>
                            </Link>
                            <p>Rishikesh holds great spiritual and historical significance. Legend has it that after slaying Ravana, Lord Rama and his brother Lakshmana meditated here</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Srinagar-imghh.jpg' className='card-img' alt='Srinagar'></img>
                                <h1>Srinagar</h1>
                            </Link>
                            <p>Situated in the Kashmir Valley, Srinagar is the summer capital of the Indian State of Jammu and Kashmir. Known as the “Paradise on Earth”,</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2025/07/Shillong-Tour-Package.webp' className='card-img' alt='Shillong'></img>
                                <h1>Shillong</h1>
                            </Link>
                            <p>Shillong – A charming hill station known for its misty hills, colonial-era charm, and vibrant Khasi culture.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Thanjavur-Imghh.png' className='card-img' alt='Thanjavur'></img>
                                <h1>Thanjavur</h1>
                            </Link>
                            <p>Thanjavur is popular for its centuries-old temples which are UNESCO World Heritage Monuments. The city is also famous for Tanjore paintings.</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2025/07/Tawang-Best-places-to-visit-in-india.webp' className='card-img' alt='Tawang'></img>
                                <h1>Tawang</h1>
                            </Link>
                            <p>Explore Tawang, Arunachal Pradesh – A spiritual Himalayan getaway known for the Tawang Monastery, Sela Pass, and breathtaking landscapes.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/Udaipur-Imghh.png' className='card-img' alt='Udaipur'></img>
                                <h1>Udaipur</h1>
                            </Link>
                            <p>Snuggled up beside the tranquil Lake Pichola, Udaipur is a city which stands true to the heritage of being a royal counterpart of Rajasthan</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2021/12/varanasi-imggh.jpg' className='card-img' alt='Varanasi'></img>
                                <h1>Varanasi</h1>
                            </Link>
                            <p>The land of Varanasi (Kashi) has been the ultimate pilgrimage spot for Hindus for ages. Often referred to as Benares, Varanasi is the oldest city</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2026/02/varkala.webp' className='card-img' alt='Varkala'></img>
                                <h1>Varkala</h1>
                            </Link>
                            <p>Varkala is a serene coastal town in Kerala, where dramatic cliffs meet golden beaches, offering stunning sunsets, soulful vibes, and a perfect escape by the sea.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2026/02/Untitled-design-4.webp' className='card-img' alt='Thekkady'></img>
                                <h1>Thekkady</h1>
                            </Link>
                            <p>Thekkady is a lush hill retreat in Kerala, famous for its wildlife, spice plantations, and the tranquil beauty of Periyar Lake nestled in the Western Ghats.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2026/02/Untitled-design-95.jpg' className='card-img' alt='Wayand'></img>
                                <h1>Wayand</h1>
                            </Link>
                            <p>Explore top places to visit at Wayanad including waterfalls, wildlife sanctuaries, trekking trails & plantation stays</p>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2026/03/mount_abu_400x300.webp' className='card-img' alt='Mount Abu'></img>
                                <h1>Mount Abu</h1>
                            </Link>
                            <p>Mount Abu is Rajasthan’s only hill station, known for cool weather, green hills, and serene spots like Nakki Lake and Dilwara Temples, perfect for a peaceful getaway.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2026/05/400-X-300-13.webp' className='card-img' alt='Dharamshala'></img>
                                <h1>Dharamshala</h1>
                            </Link>
                            <p>Visit Dharamshala for serene mountain views, Tibetan culture, and peaceful monasteries. Don’t miss the iconic HPCA Stadium, set against the stunning Himalayan backdrop.</p>
                        </div>
                        <div className='col'>
                            <Link to="#">
                                <img src='https://indiatravel.com/wp-content/uploads/2026/03/pushkar_generated_400x300.webp' className='card-img' alt='Pushkar'></img>
                                <h1>Pushkar</h1>
                            </Link>
                            <p>Pushkar is a sacred town in Pushkar, famous for Pushkar Lake and the Brahma Temple. It offers a peaceful vibe, vibrant culture, and the lively Pushkar Camel Fair experience.</p>
                        </div>
                    </div>


                </div>
            </div>
        </>
    )
}
export default Destionations;