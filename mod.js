elements.tijolos_coloridos = {
color: ["#ff0000", "#00ff00", "#0000ff", "#ffff00", "#ff00ff"],
behavior: behaviors.WALL,
category: "solids",
density: 2000,
tempHigh: 100,
stateHigh: "magma_cinza",
texture: "brick"
};

elements.magma_cinza = {
color:"#4a4a4a",
behavior: behaviors.MOLTEN,
category:"liquids",
density: 2500,
temp: 1250,
tempLow: 200,
stateLow: "stone"
};
