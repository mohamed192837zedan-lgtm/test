import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCMctqNHMtGisWfpIh_2ZzfGji3h3t9Z28",
  authDomain: "test-cb276.firebaseapp.com",
  databaseURL: "https://test-cb276-default-rtdb.firebaseio.com",
  projectId: "test-cb276",
  storageBucket: "test-cb276.firebasestorage.app",
  messagingSenderId: "516095332011",
  appId: "1:516095332011:web:37b92dc959310737bdb1ee"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

window.sendData = () => {
  console.log("Button clicked");

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!name || !email) {
    alert("Fill all fields");
    return;
  }

  push(ref(database, "users"), {
    name,
    email,
    createdAt: Date.now()
  })
  .then(() => {
    console.log("Data sent");
    alert("Data sent ✅");
  })
  .catch(err => {
    console.error("Firebase error:", err);
    alert(err.message);
  });
};
