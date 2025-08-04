function funcionConstructora(a, b) {
  this.a = a;
  this.b = b;
  this.funcion = () => {
    console.log("A los " + a + " no les agradan mucho los" + b);
  };
  this.pruebaThis = () => {
    console.log(this);
  };
  this.c = { gato: "negro", perro: "café" };
}

const variable = () => {
  // const pares = [2, 4, 6, 10, 10];
  // function esModulo(item, index) {
  //   console.log(item);
  //   console.log(index);
  //   return item % this[index] === 0;
  // }
  // const filtered = [12, 5, 8, 130, 44].filter(esModulo, pares);
  // console.log(filtered);
  // const object = undefined;
  // console.log(Object.keys(object).length > 0 ? "Si" : "No");
  console.log("miau");
};

export { variable };
