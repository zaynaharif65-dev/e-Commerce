import ProductCard from './ProductCard.jsx'
import shop from './Shop.jsx'
import { useNavigate } from "react-router-dom";
const Home = () => {
  const navigate = useNavigate()
 const handleNavigation = ()=>{
  navigate("/shop");
 };
  return (
    <>
      <div className="w-full h-auto md:h-[600px] flex flex-col md:flex-row bg-indigo-50">

        {/* LEFT SIDE */}
        <div className="w-full md:w-2/5 h-auto md:h-[500px] flex justify-center">

          <div className="
            w-[85%]
            max-w-[350px]
            h-[380px]
            bg-indigo-600
            mt-0

            md:w-5/6
            md:max-w-none
            md:h-auto
          ">

            <img
              src="/hero-banner.jpg"
              className="
                w-[90%]
                h-[340px]
                object-cover
                translate-x-[15px]
                translate-y-[15px]

                md:w-full
                md:h-[500px]
                md:translate-x-[50px]
                md:translate-y-[50px]
              "
              alt=""
            />

          </div>
        </div>


        {/* RIGHT SIDE */}
        <div className="
          w-full
          md:w-3/5
          flex flex-col
          mx-0
          mt-[60px]
          px-6

          md:mx-[40px]
          md:mt-[40px]
          md:px-0
        ">

          <div className="w-full md:w-5/6">

            <p className="text-gray-600 text-3xl md:text-4xl">
              Shop is fun
            </p>

            <h1 className="
              my-[20px]
              text-4xl
              md:text-6xl
              font-bold
              font-sans
              leading-tight
            ">
              Browse Our Premium Product
            </h1>

            <p className="text-gray-400 text-base leading-7 md:leading-8">
              Us which over of signs divide dominion deep fill bring they're
              meat beho upon own earth without morning over third. Their male
              dry. They are great appear whose land fly grass.
            </p>

            <button className="
              mt-[30px]
              md:mt-[40px]
              bg-indigo-600
              w-[150px]
              text-white
              text-base
              p-[15px]
              rounded-full
              hover:bg-white 
              hover:outline-indigo-600 
              hover:outline-2 
              transition
              duration-500 hover:text-indigo-600
            " onClick= {handleNavigation}>
              Browse Now
            </button>

          </div>
        </div>

      </div>
      <ProductCard/>
    </>
  );
};

export default Home;