//Traigo la url base de la api
const url = import.meta.env.VITE_URL_API; //http://localhost:4000/api/

//Llamada al backend(uri = ruta relativa, method = metodo HTTP, body = datos a enviar en post/put)
export function call({ uri, method = "GET", body = undefined }) {
  const token = localStorage.getItem("token"); //Tomo el token del usuario loguedo del localStorage y lo guardo en la variable token
  console.log("URL:", url + uri);
  console.log("Body:", JSON.stringify(body));

  //Ejecuto la llamada a la api
  return fetch(url + uri, {
    method: method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body), //Convierte el objeto a JSON si se pasa
  });
}

//Recordatorio = call es una funcón generica, los valores que tiene son por defecto por si no se pasa nada.
//Los parametros pasados a call desde los services se aplican a fetch cuando hace la llamada a la api solicitando o pasando esos datos
