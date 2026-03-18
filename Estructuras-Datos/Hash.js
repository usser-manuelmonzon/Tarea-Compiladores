export class Hash {
  constructor() {
    this.tabla = {};
  }

  insertar(clave, valor) {
    this.tabla[clave] = valor;
  }

  obtener() {
    return this.tabla;
  }
}