import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import list from "../data/list.json"
import Cards from './Cards';
function Freebooks() {
    const filterData=list.filter((data)=> data.category ==="free");

    var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
  };

 
    return (
   <>
   <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 ">
    <div>
        <h1 className="font-semibold text-xl pb-2">Free Offered Courses</h1>
   <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero quia, incidunt eligendi inventore veritatis excepturi numquam cupiditate dolorum, soluta et ab rem ea consectetur.</p>
   </div>
   <div>
    </div>
   
   <div>
    <Slider {...settings}>
      {filterData.map((item)=>(
        <Cards item={item} key={item.id} />
      ))}
    </Slider>
   </div>
   </div>
   </>
  )
}

export default Freebooks;
