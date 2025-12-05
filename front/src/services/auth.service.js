import { call } from "./api.service.js";

//Login del usuario
//Las credenciales serían {email, password}, lo manda el usuario en el form desde la vista

export function authLogin(credenciales) {
  console.log(credenciales);
  //retornamos a la funcion call en api.service lo siguiente
  return call({ uri: "auth/login", method: "POST", body: credenciales }); //POST con lo que este en el form de logue
}

//Registro de usuario
//Credenciales = {userbane, email, password}, lo manda el usuario en el form

export function authRegister(credenciales) {
  console.log(credenciales);
  return call({ uri: "auth/register", method: "POST", body: credenciales });
}
