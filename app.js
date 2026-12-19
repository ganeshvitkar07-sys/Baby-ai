
const firebaseConfig = {
  apiKey: "AIzaSyCe3td23tTyfVzgubVy4J-m4hmtV8yyhSU",
  authDomain: "baby-ai-9b27b.firebaseapp.com",
  projectId: "baby-ai-9b27b",
  storageBucket: "baby-ai-9b27b.firebasestorage.app",
  messagingSenderId: "272884503647",
  appId: "1:272884503647:web:564229b3a799251e0877ea"
};

function loadFirebase(url) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = url;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

// Save Google user profile in Firestore
async function saveUserProfile(user) {
  const db = firebase.firestore();
  const userRef = db.collection("users").doc(user.uid);
  const userDoc = await userRef.get();

  const profile = {
    displayName: user.displayName || "",
    photoURL: user.photoURL || null
  };

  if (userDoc.exists) {
    await userRef.update(profile);
  } else {
    await userRef.set({
      uid: user.uid,
      displayName: profile.displayName,
      email: user.email,
      photoURL: profile.photoURL,
      createdAt: firebase.firestore.Timestamp.now()
    });
  }

  console.log("BABY AI profile saved:", user.email);
}

async function startBabyAI() {
  try {
    await loadFirebase(
      "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"
    );

    await loadFirebase(
      "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"
    );

    await loadFirebase(
      "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"
    );

    firebase.initializeApp(firebaseConfig);

    const auth = firebase.auth();
    const provider = new firebase.auth.GoogleAuthProvider();
    const loginBtn = document.getElementById("loginBtn");

    loginBtn.addEventListener("click", async () => {
      try {
        if (auth.currentUser) {
          await auth.signOut();
          alert("You have logged out.");
        } else {
          await auth.signInWithPopup(provider);
        }
      } catch (error) {
        alert("Login Error: " + error.message);
      }
    });

    auth.onAuthStateChanged(async user => {
      if (user) {
        loginBtn.textContent = "Logout";
        loginBtn.title = user.email;

        try {
          await saveUserProfile(user);
        } catch (error) {
          console.error("Firestore Save Error:", error);
          alert("Profile save failed: " + error.message);
        }
      } else {
        loginBtn.textContent = "Login";
        loginBtn.title = "";
      }
    });

  } catch (error) {
    console.error("Firebase Error:", error);
    alert("Firebase connection failed: " + error.message);
  }
}

startBabyAI();

// Prepare Story Brief
const prepare = document.getElementById("prepareBtn");

prepare.addEventListener("click", () => {
  const title = document.getElementById("storyTitle").value.trim();
  const story = document.getElementById("story").value.trim();
  const style = document.getElementById("style").value;
  const voice = document.getElementById("voice").value;
  const notice = document.getElementById("notice");

  if (!title || !story) {
    notice.textContent =
      "कृपया व्हिडिओचे नाव आणि हिंदी कथा लिहा.";
    return;
  }

  notice.textContent =
    "तुमचा Story Brief तयार आहे! शैली: " +
    style + " | आवाज: " + voice;
});

// Subscribe button
document.getElementById("subscribeBtn").addEventListener("click", () => {
  alert("Payment checkout will be enabled after payment gateway setup.");
});
