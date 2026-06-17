import { useEffect, useState } from "react";
import Input from "./onChange";

const Card = ({ title, className }) => {
  const [hasLike, setHasLiked] = useState(false);
  const [count, setCount] = useState(0);
  const [payment, setPayment] = useState(false);
  const [shipping, setShipping] = useState("Delivery");

  useEffect(() => {
    console.log(`${title} has been liked: ${hasLike}`);
  }, [hasLike]);

  // onClick

  const Reaction = () => {
    setHasLiked(!hasLike)
     if (hasLike) return IncrementReaction("🥰");
     else return DecrementReaction();
  }

  const DecrementReaction = () => {
    setCount(count - 1)
  }

  const IncrementReaction = () => {
    setCount(count + 1)
  }

  const Try = () => {
    if(hasLike)
      return IncrementReaction();
      else
    return DecrementReaction();
  }

  // onChange
  const [name, setName] = useState('Guest')
  
  const handleSetName  = (e) => {
    setName(e.target.value);
  }

  //select
  const handlePayment = (e)=>{
        setPayment(e.target.value);
  }
// radio
  const handleShipping = (e) => {
    setShipping(e.target.value);
  };

  return (
    <>
      <div
        className="w-56 rounded-md flex flex-col mx-2 p-5 border border-gray-900 justify-between items-center bg-gray-700"
        onClick={Try}>
        <h4 className="text-white">{count}</h4>

        <h2 className={className}>{title}</h2>

        <button
          className="text-2xl px-5 m-5"
          // onClick={() => setHasLiked(!hasLike)}>
          onClick={Reaction}>
          {hasLike ? "🥰" : "😤"}
        </button>

        <h5
          onChange={() => setHasLiked(!hasLike)}
          onClick={() => setHasLiked(!hasLike)}
          className="cursor-pointer">
          {hasLike ? "Liked" : "Angry"}
        </h5>

        {/* onChange */}

        <div>
          <input
            type="text"
            name=""
            id=""
            value={name}
            onChange={handleSetName}
            placeholder="Username"
          />
          Results:
          <h4>{name}</h4>
        </div>
      </div>

      <div>
        <select name="" id="" value={payment} onChange={handlePayment}>
          <option value="">Select Payment Option</option>
          <option value="Visa">Visa</option>
          <option value="Mastercard">Mastercard</option>
          <option value="Giftcard">Giftcard</option>
        </select>

        <p>{payment}</p>
      </div>

      <div>
        <label htmlFor="">
          <input
            type="radio"
            name=""
            id=""
            value="Pick Up"
            onChange={handleShipping}
            checked={shipping === "Pick Up"}
          />
          Pick Up
        </label>
        <br />
        <label htmlFor="">
          <input
            type="radio"
            name=""
            id=""
            value="Delivery"
            onChange={handleShipping}
            checked={shipping === "Delivery"}
          />
          Delivery
        </label>
        <br />

        <p>Delivery:{shipping}</p>
      </div>
    </>
  );
};

export default Card;
