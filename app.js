
const firebaseConfig = {
  apiKey: "AIzaSyCe3td23tTyfVzgubVy4J-m4hmtV8yyhSU",
  authDomain: "baby-ai-9b27b.firebaseapp.com",
  projectId: "baby-ai-9b27b",
  storageBucket: "baby-ai-9b27b.firebasestorage.app",
  messagingSenderId: "272884503647",
  appId: "1:272884503647:web:564229b3a799251e0877ea"
};

const BABY_AI_BACKEND =
  "https://script.google.com/macros/s/AKfycby225-AFFNPxvDQY2wco3tdU_Qn-eLXRDVFKAXmKDpF7DrxczGTdxe4x9zH6ttLcpooLg/exec";

function loadFirebase(url) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = url;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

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
          console.log("User profile saved.");
        } catch (error) {
          console.error("Profile Error:", error);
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

// GEMINI AI STORY GENERATOR
const prepare = document.getElementById("prepareBtn");

prepare.addEventListener("click", async () => {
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

  prepare.disabled = true;
  prepare.textContent = "AI कथा तयार करत आहे...";
  notice.textContent = "कृपया थोडा वेळ थांबा...";

  try {
    const response = await fetch(BABY_AI_BACKEND, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        story:
          "कथेचे नाव: " + title +
          "\nकथेचा विषय: " + story +
          "\nमुख्य पात्र: दुर्वा. तिचा चेहरा, केस आणि गुलाबी फ्रॉक प्रत्येक दृश्यात सारखाच ठेवा." +
          "\nदुर्वाचा आवाज: 6 वर्षांच्या मुलीसारखा गोड, निरागस, आनंदी आणि नैसर्गिक. हिंदी किंवा मराठीत स्पष्ट संवाद बोलावा." +
          "\nकार्टून शैली: " + style +
          "\nआवाज: " + voice
      })
    });

    const result = await response.json();

    if (!response.ok || result.error) {
      throw new Error(result.error || "AI request failed.");
    }

    if (!result.story) {
      throw new Error("AI कडून कथा मिळाली नाही.");
    }

    notice.textContent = result.story;

  } catch (error) {
    console.error("Gemini Error:", error);
    notice.textContent =
      "कथा तयार झाली नाही. कृपया पुन्हा प्रयत्न करा. " +
      error.message;
  } finally {
    prepare.disabled = false;
    prepare.textContent = "Prepare Story Brief";
  }
});

// SUBSCRIBE BUTTON
document.getElementById("subscribeBtn").addEventListener("click", () => {
  alert("Payment checkout will be enabled after payment gateway setup.");
});
