import axios from "axios";
import type {ForecastDto} from "../data/openWeather/forecastDto.type.ts";

const cityId = "1819730";
const apiId = "bad6ce75ba0b69797996ac093244cb0e"
export async function  getForecastApi(){
    try {
        const response = await axios.get<ForecastDto>(`https://api.openweathermap.org/data/2.5/forecast?id=${cityId}&units=metric&appid=${apiId}`)
        return response.data;
    } catch (err){
        console.error(err);
        throw err;
    }
}