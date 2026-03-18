export class TablaSimbolos {
  constructor() {
    this.tabla = {};
  }

  insertar(nombre, tipo, valor) {
    if (this.tabla[nombre]) {
      return "Error: variable ya declarada";
    }
    this.tabla[nombre] = { tipo, valor };
  }

  obtener() {
    return this.tabla;
  }
}