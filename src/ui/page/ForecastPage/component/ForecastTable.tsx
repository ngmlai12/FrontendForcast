import ForecastTableRow from "./ForecastTableRow.tsx";
import type {ForecastDto} from "../../../../data/openWeather/forecastDto.type.ts";

interface Props{
    forecastDto: ForecastDto| undefined;
    isLoading: boolean;
    isError: boolean;
}
// deconstructuring
export default function ForecastTable({forecastDto,
                                          isLoading,
                                          isError
}:Props){
    return (
        <table className="table table-bordered table-dark table-striped"
        >
            <thead >
            <tr>
                <th scope="col">Date</th>
                <th scope="col">Time</th>
                <th scope="col">Temperature (Min/Max)</th>
                <th scope="col">Humidity (%)</th>
                <th scope="col">Weather</th>
            </tr>
            </thead>
            <tbody>
            {forecastDto && !isLoading && !isError &&
                forecastDto.list.map((listItem)=>(
            <ForecastTableRow
                key={listItem.dt}
            listItem={listItem}/>
            ))
            }
            </tbody>
        </table>
    )
}