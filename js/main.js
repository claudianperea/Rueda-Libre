const tarifaUrbanaHora = 10_000
const tarifaUrbanaMedioDia = 30_000
const tarifaUrbanaDia = 50_000

const tarifaMontañaHora = 15_000
const tarifaMontañaMedioDia = 45_000
const tarifaMontañaDia = 70_000

const tarifaElectricaHora = 25_000
const tarifaElectricaMedioDia = 70_000
const tarifaElectricaDia = 110_000

console.log("==== Rueda Libre JS v0.1 CARGADO ====")

console.table([
    {
      tipoBicicleta: "Urbana",
      hora: tarifaUrbanaHora,
      medioDia: tarifaUrbanaMedioDia,
      diaCompleto: tarifaUrbanaDia,
    },

    {
      tipoBicicleta: "Montaña",
      hora: tarifaMontañaHora,
      medioDia: tarifaMontañaMedioDia,
      diaCompleto: tarifaMontañaDia,
    },

    {
      tipoBicicleta: "Electrica",
      hora: tarifaElectricaHora,
      medioDia: tarifaElectricaMedioDia,
      diaCompleto: tarifaElectricaDia,
    },
])

const cantidad = 2

const total = tarifaElectricaDia * cantidad

console.log(
    `===== COTIZACIÓN RUEDA LIBRE =====
    Bicicleta: Eléctrica
    Plan: DiaCompleto
    Cantidad: ${cantidad}
    Total: $${total}`
);