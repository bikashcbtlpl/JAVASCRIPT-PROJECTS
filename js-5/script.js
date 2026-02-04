function fakeApiCall() {
  return new Promise((resolve, reject) => {
    console.log("Fetching data from server...");

    setTimeout(() => {
      let success = true; 

      if (success) {

        resolve("Data fetched successfully!");

      } else {

        reject("Server error");
        
      }
    }, 2000);
  });
}

fakeApiCall()
  .then(data => {
    console.log("Data received:", data);
  })
  .catch(error => {
    console.log("Error:", error);
  });
