//setTimeout(callback, delay);

// setTimeout(() => window.alert("Hello"), 3000);

let timeoutID;

function startTime(){
  timeoutID=setTimeout(() => window.alert("Hello"), 3000);
  console.log("Started");

}
function clearTime() {
  clearTimeout(timeoutID);
  console.log("Cleared");
}