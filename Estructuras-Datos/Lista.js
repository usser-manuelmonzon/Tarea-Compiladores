export class Lista {
  constructor() {
    this.lista = [];
  }

  agregar(valor) {
    this.lista.push(valor);
  }

  obtener() {
    return this.lista;
  }
}