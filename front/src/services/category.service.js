import { call } from "./api.service.js";

//Traer todos los tareas
export function getCategories() {
  return call({ uri: "categories" });
}

//Nota: En este service solo uso un GET para traer las categorias
//Por lo general las categorías ya estan predeterminadas y no
//se cargan o modifican desde el front, sería mas logico hacer eso
//desde el grado de administrador y asi poder modificar el sitio
//pero no se necesita en este caso
