// Configuración de Firebase para las cuentas en la nube.
// Mientras esté en null, la web funciona igual, pero sin cuentas con email
// (todo se guarda en el navegador de cada persona).
//
// Para activarlas, pega aquí el objeto que te da Firebase en
// Configuración del proyecto → Tus apps → Web → «Configuración del SDK» (opción «Config»).
// Estos datos no son secretos: Firebase los protege con las reglas de firestore.rules.
//
// Ejemplo (los valores son inventados):
// window.FIREBASE_CONFIG = {
//   apiKey: "AIza...",
//   authDomain: "tu-proyecto.firebaseapp.com",
//   projectId: "tu-proyecto",
//   storageBucket: "tu-proyecto.appspot.com",
//   messagingSenderId: "123456789",
//   appId: "1:123456789:web:abc123"
// };
window.FIREBASE_CONFIG = null;
