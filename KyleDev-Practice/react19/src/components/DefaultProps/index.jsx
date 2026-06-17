import Sample from './defaultpropsSample'

const defaultProps = () => {
  return(
    <>
        <Sample name='RJ Kyle' age={25} isStudent={true} />   
        <Sample name='Joshua' age={22} isStudent={false} />   
        <Sample />   
    </>
  )
}

export default defaultProps