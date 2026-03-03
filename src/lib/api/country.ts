import { Country } from "@/types";
import { api } from "./axios";


export const getCountryByName = async (name: string) => {
    if(!name) {
        return (await api.get(`/all?fields=name,flags`)).data;
    }else{
        return (await api.get(`/name/${name}`)).data;
    }
};

