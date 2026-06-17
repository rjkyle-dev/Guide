import PropTypes from "prop-types";

 

const Test = (props) => {
  return (
  
      props.isLogin ? <h3>Welcome {props.username}</h3> : <h3>Please login to continue!</h3>
  
  
  );
};

Test.defaultProps = {
  isLogin: PropTypes.bool,
  username: "Guest"
}

export default Test;