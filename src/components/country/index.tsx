import { useState } from "react";
import './style.css'
import type { Country as CountryT} from "@/types";


const CountryCard = (params: {Country?: CountryT}) => {
    const paramCountry = params.Country;
    const [country, setCountry] = useState<CountryT|null>(paramCountry? paramCountry:null)


    return (
    <>
    {country ?
    (<div className={`CountryContainer`}>
        <img className= "CountryImage" src={country.flags.png}></img>
        <div className="CountryDataContainer">
          <h1 className="name">{country.name.common}</h1>
          <h4 className="aux_info">{country.name.official}</h4>
        </div>
    </div>): <h1>Loading...</h1>}
    </>
    )
}
export default CountryCard

