/* =====================================================================
   ELO BEAUTY HOUSE - I TUOI DATI
   È l'unico file da modificare per cambiare contatti, foto e recensioni.
   Scrivi solo DENTRO le virgolette "". Non togliere virgole o parentesi.
   ===================================================================== */

const DATI = {
  // Numero WhatsApp con 39 davanti, senza + e senza spazi. Es: "393331234567"
  whatsapp: "393773708660",
  telefono: "",          // come vuoi che si legga. Es: "333 123 4567"
  email: "elobeautyhouse@gmail.com",
  indirizzo: "Via Francesco Cilea 7A, Cervia",         // Es: "Via Roma 1, 00000 Città (XX)"
  instagram: "https://www.instagram.com/elobeautyhouse?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==",         // link completo. Es: "https://www.instagram.com/nomeprofilo"
  facebook: "",
  recensioniGoogle: "https://g.page/r/CQp1ZlDOPbeDEBM/review",
  partitaIva: "02770100390",

  orari: [
    ["Lunedì – Venerdì", "10:00 – 18:00"],
    ["Sabato", "10:00 – 16:00"],
    ["Domenica", "Chiuso"]
  ],

  /* FOTO: carica i file nella cartella "foto" con ESATTAMENTE questi nomi.
     Finché una foto manca, il sito mostra un riquadro decorativo. */
  foto: {
    hero: "foto/fotohero.jpg",
    centro: "foto/centro.jpg",
    centro2: "foto/dettaglio.jpg",
    consuelo: "foto/consuelo.jpeg",
    giada: "foto/giada.jpeg"
  },

  galleria: [
    "foto/galleria-1.jpg",
    "foto/galleria-2.jpg",
    "foto/galleria-3.jpg",
    "foto/galleria-4.jpg",
    "foto/galleria-5.jpg",
    "foto/galleria-6.jpg",
    "foto/galleria-7.jpg",
    "foto/galleria-8.jpg",
    "foto/galleria-9.jpg",
    "foto/galleria-10.jpg",
    "foto/galleria-11.jpeg"
  ],

  /* RECENSIONI: inserisci solo recensioni vere, con il consenso della cliente.
     Esempio (togli le due barre // per usarlo):
     { testo: "Testo della recensione", nome: "Maria R." },                 */
  recensioni: [
  ],

  /* PRODOTTI CONSIGLIATI: se la lista è vuota la sezione resta nascosta.
     { nome: "Nome prodotto", descrizione: "A cosa serve" },                */
  prodotti: [
  ]
};
