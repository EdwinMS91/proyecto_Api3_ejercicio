import { useEffect, useState } from "react";

function Api3() {
  const [info, setInfo]= useState({});
  const [error, setError]= useState("");

  useEffect(() => {
    traerApi();
  }, []);

  async function traerApi(){
    try{
      const res=await fetch(
        "https://api.allorigins.win/raw?url=https://www.fruityvice.com/api/fruit/1"
        //se usó el proxy: https://api.allorigins.win/raw? como sevidor intermediario para que...
        //...añadiera los CORPS necesarios con el fin de que el navegador permita que React lea la respuesta que genera la api.
      );

      const data=await res.json();
      console.log(data);

      setInfo(data);
    }
      catch(err){
        setError("No se pudo conectar con la Api");
      }
  }

  return (
    <div>
      <h1>Componente Api3</h1>
        <p>{error}</p>
        <p>{JSON.stringify(info)}</p>
    </div>
  );
}

export default Api3;