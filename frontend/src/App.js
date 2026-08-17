import React from "react";
import axios from "axios";

function App() {
  const sendData = () => {
    axios.post("http://localhost:5000/api/users", {  // this is the request body
      name: "Alice",
      email: "alice@example.com"
    })  // axios.post("http://localhost:5000/api/users", {...}) → sends a POST request , The { name, email } part → becomes req.body on the backend
    .then(response => {
      console.log(response.data);
      alert(response.data.message);
    })
    .catch(error => {
      console.error("Error sending data:", error);
      alert("Failed to send data");
    });
  };

  axios.get('http://localhost:5000/api/users').then((response) => {
    console.log(response.data)
  })

  return (
    <div style={{ padding: "20px" }}>
      <h1>MERN Frontend with Axios</h1>
      <button onClick={sendData}>Send Data</button>
    </div>
  );
}

export default App;
