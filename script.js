const esfera = document.getElementById("esfera");

function corAleatoria() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return { r, g, b };
}

esfera.addEventListener("mouseenter", () => {
  const { r, g, b } = corAleatoria();

  esfera.style.background = `
    radial-gradient(circle at 30% 30%, 
    rgb(255,255,255), 
    rgb(${r},${g},${b}) 40%, 
    rgb(${r/2},${g/2},${b/2}) 70%)
  `;
});