import type {List} from "../../../../data/openWeather/forecastDto.type.ts";
import {format} from "date-fns";

interface Props {
    listItem: List
}

// deconstructuring
export default function ({listItem}: Props){
    return (
        <tr className="align-middle">
            <th scope="row">{format(new Date(listItem.dt*1000), "dd/MM/yyyy")}</th>
            <td>{format(new Date(listItem.dt*1000), "HH:mm:ss")}</td>
            <td>{listItem.main.temp_min}/{listItem.main.temp_max}</td>
            <td>{listItem.main.humidity}%</td>
            <td className="text-center">
                {
                    listItem.weather.map((weather) => (
                        <div key={weather.icon}>
                            <img src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}/>
                        </div>
                    ))
                }
            </td>
        </tr>
    )
}