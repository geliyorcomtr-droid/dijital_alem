(() => {
  const btn = document.getElementById("useLocation");
  const place = document.getElementById("locPlace");
  const acc = document.getElementById("locAcc");
  if (!btn || !place || !acc) return;

  const fallback = () => {
    place.textContent = "Aksaray";
    acc.textContent = "Doğruluk: ±50 m";
  };

  btn.addEventListener("click", () => {
    if (!navigator.geolocation) {
      fallback();
      return;
    }
    acc.textContent = "Konum alınıyor…";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const meters = Math.max(1, Math.round(pos.coords.accuracy || 50));
        place.textContent = "Aksaray";
        acc.textContent = `Doğruluk: ±${meters} m`;
      },
      () => fallback(),
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 30000 }
    );
  });
})();
