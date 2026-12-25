// TelePop frontend config.
// Deploy ke baad Worker ka URL yahan aayega, maslan:
//   window.TELEPOP_API_BASE = "https://telepop-api.<account>.workers.dev";
// Khali "" ka matlab hai: API usi origin par hai jahan se app serve ho raha hai.
// Local test ke liye override: ?api=http://127.0.0.1:8787
// ya localStorage me "telepop_api_base" set karo. Koi token/password yahan nahi rakha jata.
window.TELEPOP_API_BASE = "https://telepop-api.telepop.workers.dev";
