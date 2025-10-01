const quotes = [
  "Believe you can and you're halfway there.",
  "Success is not final, failure is not fatal: It is the courage to continue that counts.",
  "Dream big and dare to fail.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Happiness is not something ready-made. It comes from your own actions.",
  "It always seems impossible until it’s done.",
  "Your limitation—it’s only your imagination."
];

function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").textContent = quotes[randomIndex];
}