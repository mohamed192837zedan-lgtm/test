// Firebase core
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";

// Realtime Database
import {
  getDatabase,
  ref,
  push
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-database.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCMctqNHMtGisWfpIh_2ZzfGji3h3t9Z28",
  authDomain: "test-cb276.firebaseapp.com",
  databaseURL: "https://test-cb276-default-rtdb.firebaseio.com",
  projectId: "test-cb276",
  storageBucket: "test-cb276.firebasestorage.app",
  messagingSenderId: "516095332011",
  appId: "1:516095332011:web:37b92dc959310737bdb1ee"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Function to send data
window.sendData = function () {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (name === "" || email === "") {
    alert("Please fill all fields");
    return;
  }

  push(ref(database, "users"), {
    name: name,
    email: email
  })
  .then(() => {
    alert("Data sent successfully ✅");
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
  })
  .catch((error) => {
    alert(error.message);
  });
};
