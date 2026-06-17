let name = ()=>{
  return new Promise((resolve , reject) => {
    setTimeout(()=>{
      resolve('RJ Kyle')
    }, 2000)
  })
}
let age = ()=>{
  return new Promise((resolve , reject) => {
    setTimeout(()=>{
      resolve(23)
    }, 4000)
  })
}
let gender = ()=>{
  return new Promise((resolve , reject) => {
    setTimeout(()=>{
      resolve('Male')
    }, 6000)
  })
}
console.log('Long Hand Way:')
name().then((disName) => 
  {
  console.log("Name: ",disName)
  return age()
}).then((disAge)=> 
  {
  console.log("Age: ", disAge)
  return gender() 
}).then((disGender)=>{
  console.log("Gender: ", disGender)
})


let year = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("3rd Year");
    }, 2000);
  })
}
let course = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("BSIS");
    }, 4000);
  })
}
let school = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("DNSC");
    }, 6000);
  })
}
// 'Short Hand Way:'
console.log("Year: ", await year())
console.log("Course: ", await course())
console.log("School: ", await school())
