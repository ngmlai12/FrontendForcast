import type {ForecastDto} from "../../../../data/openWeather/forecastDto.type.ts";
import {Spinner} from "react-bootstrap";

interface Props{
    forecastDto: ForecastDto;
    isLoading: boolean

}

export default function ForecastTitlePlace({forecastDto, isLoading}:Props){
    return(
        <h2 className="fst-italic text-white-50 mb-10">
            {
                forecastDto && !isLoading
                    ?forecastDto.city.name
                    :<Spinner/>
            }
        </h2>
    )
}