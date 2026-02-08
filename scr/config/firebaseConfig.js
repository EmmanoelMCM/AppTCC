import firebase from "firebase"; // Importação completa para v8 no Snack

const firebaseConfig = {
  apiKey: "AIzaSyB_r84-0TMy2l0lGAGV2dHzxrbIwx02Ixk",
  authDomain: "apptcc-24708.firebaseapp.com",
  projectId: "apptcc-24708",
  storageBucket: "apptcc-24708.firebasestorage.app",
  messagingSenderId: "618641154955",
  appId: "1:618641154955:web:0b96305b579cc09a75058e"
};

// Inicializa com segurança
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export const auth = firebase.auth();
export default firebase;