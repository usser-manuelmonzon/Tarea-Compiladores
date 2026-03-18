class Nodo {
  constructor(valor) {
    this.valor = valor;
    this.izq = null;
    this.der = null;
  }
}

export class ArbolBalanceado {
  constructor() {
    this.raiz = null;
  }

  insertar(valor) {
    this.raiz = this._insertarRec(this.raiz, valor);
  }

  _insertarRec(nodo, valor) {
    if (!nodo) return new Nodo(valor);

    if (valor < nodo.valor) {
      nodo.izq = this._insertarRec(nodo.izq, valor);
    } else {
      nodo.der = this._insertarRec(nodo.der, valor);
    }

    return nodo;
  }

  obtener() {
    return this.raiz;
  }
}