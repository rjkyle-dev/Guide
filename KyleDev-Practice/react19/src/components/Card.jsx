import { useEffect, useState } from "react";

const Card = ({title, placeholder, name, className}) => {

  const [hasLike, setHasLiked] =  useState(false);

  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(`${title} has been liked: ${hasLike}`)
  }, [hasLike]);

   return (
     <>
       <div className="w-56 rounded-md flex flex-col mx-2 p-5 border border-gray-900 justify-between items-center bg-gray-700"
       onClick={() => setCount(count + 1)}
       >
        <h4 className="text-white">{count || null}</h4>

         <h2 className={className}>{title}</h2>

           <button
             className="text-2xl px-5 m-5"
             onClick={() => setHasLiked(!hasLike)}>
             {hasLike ? "🥰" : "😤"}
           </button>



           <h5
             onChange={() => setHasLiked(!hasLike)}
             onClick={() => setHasLiked(!hasLike)}
             className="cursor-pointer"
             >
             {hasLike ? "Liked" : "Angry"}
           </h5>
               </div>
        
     </>
   );
}

export default Card;