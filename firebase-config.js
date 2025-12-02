// firebase-config.js

// Importa as funções do Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";

// --------------------------------------------------------------
const firebaseConfig = {
   apiKey: "AIzaSyDtJ8g7a8qz-0NXSRFnk3U-b_KIbEhkZMM",
  authDomain: "petcare-projeto-2f2a6.firebaseapp.com",
  projectId: "petcare-projeto-2f2a6",
  storageBucket: "petcare-projeto-2f2a6.firebasestorage.app",
  messagingSenderId: "471006136036",
  appId: "1:471006136036:web:49a34afb7402d9eaf68ef1"
};
// --------------------------------------------------------------

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Inicializa o Banco de Dados e exporta para usar nos outros arquivos
const db = getFirestore(app);

export { db };

