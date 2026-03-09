import React from 'react'
import Cards from './Cards';
import list from "../data/list.json"
import { Link } from 'react-router-dom';


function Course() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 "><div
      className="mt-28 items-center justify-center text-center">
        <h1 className="text-2xl ">
        We're delighted to have you <span className="text-pink-500">Here! :)

        </span>
          
      </h1>
      
    <p className="mt-12">Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis non, nesciunt est nobis facere ipsa. Doloribus asperiores cupiditate quos mollitia voluptates. Accusantium voluptatibus quam corporis quaerat amet, magni vitae reiciendis. Tempora quisquam sed labore aliquid ipsa distinctio, corporis quasi perferendis facere accusamus eligendi! Et animi reprehenderit nulla tempore neque eum, facere asperiores pariatur iste amet.</p>
     <Link to="/"><button className=" mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover: bg-pink-700 duration-300">Back</button></Link>
      </div>
      <div className="mt-12 grid grid-col-1 md:grid-cols-4">
        {
          list.map((item)=>(
            <Cards key={item.id} item={item}/>
          )
          )
        }
      </div>
      </div>
    </>
  )
}

export default Course;
