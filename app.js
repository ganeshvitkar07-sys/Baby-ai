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
  const ref = db.collection("users").doc(user.uid);

  await ref.set({
    uid: user.uid,
    displayName: user.displayName || "",
    email: user.email || "",
    photoURL: user.photoURL || null
  }, { merge: true });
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

    loginBtn.onclick = async () => {
      try {
        if (auth.currentUser) {
          await auth.signOut();
        } else {
          await auth.signInWithPopup(provider);
        }
      } catch (error) {
        alert("Login Error: " + error.message);
      }
    };

    auth.onAuthStateChanged(async user => {
      loginBtn.textContent = user ? "Logout" : "Login";

      if (user) {
        try {
          await saveUserProfile(user);
        } catch (error) {
          console.error(error);
        }
      }
    });

  } catch (error) {
    console.error("Firebase Error:", error);
  }
}

startBabyAI();

const prepare = document.getElementById("prepareBtn");
const notice = document.getElementById("notice");

prepare.addEventListener("click", async () => {
  const title = document.getElementById("storyTitle").value.trim();
  const story = document.getElementById("story").value.trim();
  const style = document.getElementById("style").value;
  const voice = document.getElementById("voice").value;
const storyType = document.getElementById("storyType").value;
  if (!title || !story) {
    notice.textContent = "कृपया नाव आणि कथा लिहा.";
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
          "\nकथेचा प्रकार: " + storyType +
          "\nकथेचा विषय: " + story +
          "\nमुख्य पात्र: दुर्वा. प्रत्येक दृश्यात चेहरा, केस आणि गुलाबी फ्रॉक सारखाच ठेवा." +
          "\nआवाज: 6 वर्षांच्या मुलीसारखा गोड आणि नैसर्गिक." +
          "\nकार्टून शैली: " + style +
          "\nआवाज भाषा: " + voice +
          "\nकथा हिंदीमध्ये स्पष्ट परिच्छेदांत लिहा."
      })
    });

    const result = await response.json();

    if (!response.ok || result.error) {
      throw new Error(result.error || "Request failed");
    }

    if (!result.story) {
      throw new Error("कथा मिळाली नाही.");
    }

    notice.style.whiteSpace = "pre-wrap";
    notice.style.textAlign = "left";
    notice.style.lineHeight = "1.8";
    notice.style.fontSize = "16px";
    notice.style.color = "#24243b";
    notice.textContent = result.story;

  } catch (error) {
    notice.textContent = "Error: " + error.message;
  } finally {
    prepare.disabled = false;
    prepare.textContent = "Prepare my story brief →";
  }
});

document.getElementById("subscribeBtn").onclick = () => {
  alert("Payment सुविधा लवकरच सुरू होईल.");
};
document.getElementById("videoBtn").onclick = () => {
  speechSynthesis.cancel();
  const story = document.getElementById("notice").innerText;
  const voice = new SpeechSynthesisUtterance(story);
  voice.lang = "mr-IN";
  voice.rate = 0.9;
  voice.rate = 0.9;
voice.pitch = 1.4;
voice.volume = 1;
  voice.onend = () => speechSynthesis.cancel();
  speechSynthesis.speak(voice);
};
