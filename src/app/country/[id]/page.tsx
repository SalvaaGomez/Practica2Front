'use client';

import { getCountryByName } from "@/lib/api/country";
import type { CountryDetails as CountryT } from "@/types";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import "./page.css";
    
type LoadState = "idle" | "loading" | "success" | "error";

const Pais = () => {
  const params = useParams();
  const name = params?.id;

  const [state, setState] = useState<LoadState>("idle");
  const [country, setCountry] = useState<CountryT | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (name === undefined || name === null) {
      setState("error");
      setError("Nombre del país inválido.");
      return;
    }

    setCountry(null);
    setError(null);
    setState("loading");

    getCountryByName(name.toString())
      .then((res) => {
        console.log(res[0]);
        setCountry(res[0]);
        setState("success");
      })
      .catch((e: any) => {
        setState("error");
        setError(e?.message ? `No se pudo cargar el país: ${e.message}` : "No se pudo cargar el país.");
      });
  }, [name]);

  return (
  <div className="countryPage">
    <Link href="/" className="backButton">Atrás</Link>
    {state === "loading" && <h2>Cargando país...</h2>}
    {state === "error" && <h2>{error}</h2>}
    {state === "success" && country && (
      <div className="countryCard">
        <div className="flagContainer">
          <img src={country.flags.png} className="flag" />
        </div>

        <div className="textContainer">
          <h1>{country.name.common}</h1>
          <h3 className="nombre_oficial">{country.name.official}</h3>

          <div className="caracteristicas">
            <p><strong>Capital:</strong> {country.capital?.join(", ")}</p>
            <p><strong>Región:</strong> {country.region}</p>
            <p><strong>Subregión:</strong> {country.subregion}</p>
            <p><strong>Población:</strong> {country.population.toLocaleString()}</p>
            <p><strong>Área:</strong> {country.area.toLocaleString()} km²</p>
            <p><strong>Continente:</strong> {country.continents?.join(", ")}</p>
            <p><strong>Zona horaria:</strong> {country.timezones?.join(", ")}</p>
            <p>
              <strong>Moneda: </strong> 
              {Object.values(country.currencies || {}).map((c) => 
                `${c.name} (${c.symbol})`).join(", ")
              }
            </p>
            <p>
              <strong>Idiomas: </strong>{" "}
              {Object.values(country.languages || {}).join(", ")}
            </p>
          </div>

          <div className="botonGoogleMaps">
            <a href={country.maps.googleMaps} target="_blank">
              Ver en Google Maps
            </a>
          </div>

        </div>

      </div>
    )}
  </div>
);
};

export default Pais;