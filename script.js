const liczniki = document.querySelectorAll(".ilosc");

liczniki.forEach((licznik) => {
  const przyciskMinus = licznik.querySelector(".ilosc__przycisk--minus");
  const przyciskPlus = licznik.querySelector(".ilosc__przycisk--plus");
  const liczba = licznik.querySelector(".ilosc__liczba");
  let ilosc = 0;

  const odswiez = () => {
    liczba.textContent = ilosc;
    przyciskMinus.disabled = ilosc === 0;
  };

  przyciskPlus.addEventListener("click", () => {
    ilosc += 1;
    odswiez();
  });

  przyciskMinus.addEventListener("click", () => {
    if (ilosc > 0) {
      ilosc -= 1;
      odswiez();
    }
  });

  odswiez();
});
