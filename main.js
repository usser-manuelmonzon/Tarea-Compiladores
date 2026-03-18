import { TablaCompacta } from './Estructuras-Datos/TablaCompacta.js';
import { Lista } from './Estructuras-Datos/Lista.js';
import { Hash } from './Estructuras-Datos/Hash.js';
import { ArbolBalanceado } from './Estructuras-Datos/ArbolBalanceado.js';
import { TablaSimbolos } from './Estructuras-Datos/TablaSimbolos.js';

// FUNCIONES AUXILIARES
const setText = (id, texto) => {
  const el = document.getElementById(id);
  if (el) el.innerText = texto;
};

const mostrarResultado = (id, data) => {
  const el = document.getElementById(id);
  if (el) el.innerText = JSON.stringify(data, null, 2);
};

// DEFINICIONES
setText("def1", "Estructura optimizada que elimina redundancias en almacenamiento.");
setText("def2", "Estructura lineal secuencial para manejar datos.");
setText("def3", "Estructura con acceso rápido mediante claves hash.");
setText("def4", "Estructura jerárquica equilibrada para búsquedas eficientes.");
setText("def5", "Estructura que almacena variables y tipos en compiladores.");

// FUNCIONES

window.ejecutarTablaCompacta = () => {
  const tc = new TablaCompacta();
  tc.agregar(1, "if");
  tc.agregar(2, "while");
  tc.agregar(3, "return");

  mostrarResultado("out1", tc.obtener());
};

window.ejecutarLista = () => {
  const lista = new Lista();
  lista.agregar("int");
  lista.agregar("x");
  lista.agregar("=");

  mostrarResultado("out2", lista.obtener());
};

window.ejecutarHash = () => {
  const hash = new Hash();
  hash.insertar("x", 10);
  hash.insertar("y", 20);
  hash.insertar("z", 30);

  mostrarResultado("out3", hash.obtener());
};

window.ejecutarArbol = () => {
  const arbol = new ArbolBalanceado();
  arbol.insertar(10);
  arbol.insertar(5);
  arbol.insertar(15);

  mostrarResultado("out4", arbol.obtener());
};

window.ejecutarTablaSimbolos = () => {
  const ts = new TablaSimbolos();
  ts.insertar("x", "int", 10);
  ts.insertar("y", "float", 20.5);
  ts.insertar("x", "int", 50); // error controlado

  mostrarResultado("out5", ts.obtener());
};