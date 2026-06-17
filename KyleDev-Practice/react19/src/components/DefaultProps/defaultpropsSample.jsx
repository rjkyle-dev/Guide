import PropsTypes from "prop-types";

const PropsSample = (props) => {
  

  return (
    <>
     <div>
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      <p>Student: {props.isStudent ? "Yes" : "No"}</p>
     </div>
    </>
  )
}




PropsSample.propTypes = {
  name: PropsTypes.string,
  age: PropsTypes.number,
  isStudent: PropsTypes.bool
}

// This why called Default Props
PropsSample.defaultProps = {
  name: "Guest",
  age: 0,
  isStudent: false
};
// End Default Props
export default PropsSample