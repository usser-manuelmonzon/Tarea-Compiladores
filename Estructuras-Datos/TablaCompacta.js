export class TablaCompacta {
  constructor() {
    this.tabla = [];
  }

  agregar(id, token) {
    this.tabla.push({ id, token });
  }

  obtener() {
    return this.tabla;
  }
}