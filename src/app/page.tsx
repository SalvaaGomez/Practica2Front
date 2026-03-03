'use client'
import Link from "next/link";
import "./page.css"
import { useEffect, useState } from "react";
import type { Country as CountryT} from "@/types";
import CountryCard from "@/components/country";
import { getCountryByName} from "@/lib/api/country";

const Home = () => {

  const [inputText, setInputText]= useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [Countries, setCountries] = useState<CountryT[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string|null>(null);

  useEffect(()=>{
    setLoading(true);

    const peticion = getCountryByName(`${search}`);
    peticion.then((e)=>{
      console.log(e);
      setCountries(e);  
      setError(null);
    }).catch((e)=>{
      setError(`Error cargando los datos: ${e.message? e.message: e}`)
    }).finally(()=>{
      setLoading(false);
    })
  },[search])

  return ( 
   <div>
      <h1>Buscador de Países</h1>
      <div className="mainContainer">     
      <div className="searchContainer">
        <input type="text" onChange={(e)=>{setInputText(e.target.value)}}/>
        <button onClick={()=>{setSearch(inputText)}}>Search</button>
      </div>
        <div className="CountriesContainer">
          {loading ? <h2>Loading...</h2> : 
          (error ? <h2>{error}</h2> :
          Countries.map((e)=><Link style={{textDecoration: "none"}} key={e.name.common} href={`/country/${(e.name.common).toLowerCase()}`}><CountryCard Country={e}/></Link>))
          }
        </div>
      </div>
    </div>
  );
}

export default Home;