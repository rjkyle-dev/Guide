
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
 const displayDetails = async () => {   
    console.log("Year: ", await year())
    console.log("Course: ", await course())
    console.log("School: ", await school())
 }

