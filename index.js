const precios = {
  "Buenos Aires": {
    "La Plata": 5800,
    "Mar del Plata": 9200,
    "Bahía Blanca": 9700,
    "San Nicolás": 5200,
    Tandil: 6100,
    Pergamino: 5400,
  },
  CABA: {
    "Ciudad Autónoma de Buenos Aires": 6500,
  },
  Catamarca: {
    "San Fernando del Valle": 7800,
    "Valle Viejo": 7600,
    Belén: 8200,
    Tinogasta: 8300,
  },
  Chaco: {
    Resistencia: 8500,
    Barranqueras: 8300,
    "Presidencia Roque Sáenz Peña": 8800,
    "Villa Ángela": 8600,
  },
  Chubut: {
    Rawson: 11000,
    Trelew: 11200,
    "Comodoro Rivadavia": 12500,
    "Puerto Madryn": 11800,
  },
  Córdoba: {
    "Córdoba Capital": 7000,
    "Villa Carlos Paz": 7200,
    "Río Cuarto": 7600,
    "Villa María": 7400,
    "San Francisco": 7300,
  },
  Corrientes: {
    "Corrientes Capital": 7900,
    Goya: 8100,
    "Paso de los Libres": 8300,
    Mercedes: 8000,
  },
  "Entre Ríos": {
    Paraná: 7600,
    Concordia: 7800,
    Gualeguaychú: 7700,
    Colón: 7600,
  },
  Formosa: {
    "Formosa Capital": 9000,
    Clorinda: 8800,
    Pirané: 8700,
    "El Colorado": 8600,
  },
  Jujuy: {
    "San Salvador de Jujuy": 8500,
    Palpalá: 8400,
    "Libertador Gral. San Martín": 8700,
    "La Quiaca": 8900,
  },
  "La Pampa": {
    "Santa Rosa": 8200,
    "General Pico": 8400,
    Toay: 8100,
    Realicó: 8600,
  },
  "La Rioja": {
    "La Rioja Capital": 7800,
    Chilecito: 8200,
    Aimogasta: 8000,
    Chamical: 8100,
  },
  Mendoza: {
    "Mendoza Capital": 7500,
    "San Rafael": 8200,
    "Godoy Cruz": 7600,
    Guaymallén: 7600,
    "Luján de Cuyo": 7800,
  },
  Misiones: {
    Posadas: 9200,
    Oberá: 9000,
    Eldorado: 9100,
    "Puerto Iguazú": 9400,
  },
  Neuquén: {
    "Neuquén Capital": 10500,
    "Cutral Có": 10200,
    "Plaza Huincul": 10300,
    "San Martín de los Andes": 11500,
  },
  "Río Negro": {
    Viedma: 10800,
    "San Carlos de Bariloche": 12500,
    "General Roca": 11000,
    Cipolletti: 10900,
  },
  Salta: {
    "Salta Capital": 8600,
    "San Ramón de la Nueva Orán": 8800,
    Tartagal: 8900,
    Cafayate: 9000,
  },
  "San Juan": {
    "San Juan Capital": 7800,
    Rawson: 7700,
    Chimbas: 7600,
    Pocito: 7700,
  },
  "San Luis": {
    "San Luis Capital": 7600,
    "Villa Mercedes": 7800,
    Merlo: 8000,
  },
  "Santa Cruz": {
    "Río Gallegos": 14000,
    "Caleta Olivia": 13500,
    "El Calafate": 15000,
    "Pico Truncado": 13200,
  },
  "Santa Fe": {
    "Santa Fe Capital": 3000,
    Rosario: 4500,
    Rafaela: 3800,
    Reconquista: 4100,
    "Santo Tomé": 3200,
    "Venado Tuerto": 4600,
  },
  "Santiago del Estero": {
    "Santiago del Estero Capital": 7800,
    "La Banda": 7700,
    "Termas de Río Hondo": 8000,
  },
  "Tierra del Fuego": {
    Ushuaia: 18000,
    "Río Grande": 17500,
    Tolhuin: 17000,
  },
  Tucumán: {
    "San Miguel de Tucumán": 8200,
    "Tafí Viejo": 8100,
    "Yerba Buena": 8300,
    Concepción: 8400,
  },
};

const provinciasSelect = document.getElementById("provincia");
const ciudadesSelect = document.getElementById("ciudad");
const bultosInput = document.getElementById("bultos");
const resultadoDiv = document.getElementById("resultado");

// Cargar ciudades según provincia
provinciasSelect.addEventListener("change", () => {
  const provincia = provinciasSelect.value;
  ciudadesSelect.innerHTML = "<option value=''>Seleccionar</option>";

  if (precios[provincia]) {
    Object.keys(precios[provincia]).forEach((ciudad) => {
      const option = document.createElement("option");
      option.value = ciudad;
      option.textContent = ciudad;
      ciudadesSelect.appendChild(option);
    });
  }
});

// Calcular precio
function calcular() {
  const provincia = provinciasSelect.value;
  const ciudad = ciudadesSelect.value;
  const bultos = parseInt(bultosInput.value || 0);

  if (!provincia || !ciudad || bultos <= 0) {
    resultadoDiv.innerHTML = "⚠️ Completa todos los datos";
    return;
  }

  let precioBase = precios[provincia][ciudad];

  // Regla de bultos > 10 → +50%
  if (bultos > 10) {
    precioBase *= 1.5;
  }

  const total = Math.round(precioBase);

  resultadoDiv.innerHTML = `
    <strong>Provincia:</strong> ${provincia}<br>
    <strong>Ciudad:</strong> ${ciudad}<br>
    <strong>Bultos:</strong> ${bultos}<br><br>
    💰 <strong>Precio estimado: $${total}</strong>
  `;
}
