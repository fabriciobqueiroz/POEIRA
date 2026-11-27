// Cole aqui a configuração do seu projeto Firebase.
// Onde achar: console.firebase.google.com → seu projeto → engrenagem (Configurações do projeto)
// → aba Geral → "Seus apps" → app da Web (</>) → "Configuração do SDK" → opção "Config".
export const firebaseConfig = {
  apiKey: "AIzaSyA901vQP6HZzJsvk4NjXdARs1cODXrUOFA",
  authDomain: "poeira-offroad.firebaseapp.com",
  projectId: "poeira-offroad",
  storageBucket: "poeira-offroad.firebasestorage.app",
  messagingSenderId: "101009667364",
  appId: "1:101009667364:web:c4cbd6edb88d49e92a6fb1"
};

// false = as fotos ficam no próprio banco (Firestore). Funciona no plano gratuito (Spark).
// true  = as fotos vão para o Cloud Storage. Exige o plano Blaze (pago por uso, com cota gratuita)
//         e o Storage ativado no console. Recomendado quando o app crescer.
export const USE_STORAGE = false;
