import { format } from "date-fns";
import type {ForecastDto} from "../../../../data/openWeather/forecastDto.type.ts";

interface Props {
    forecastDto: ForecastDto | undefined;
    lastUpdateTime : Date | undefined;
    isLoading: boolean;
    isError: boolean;
}

export default function ForecastTitleName({
                                              forecastDto,
                                              lastUpdateTime,
                                              isLoading,
                                              isError
                                          }: Props) {
    return (
        <div className="d-flex justify-content-between mt-3">
            <h1 className="fw-bold text-light mb-2">5 Day / 3 Hour Forecast</h1>
            <div className="d-flex justify-content-start">
                <div className="text-end">
                    Last Update Time:<br/>
                    {
                        forecastDto && lastUpdateTime && !isLoading && !isError
                        ?format(new Date(),"dd/MM/yyyy HH:mm:ss")
                        :"Reloading"
                    }
                </div>
                <button id="refresh-btn"></button>
            </div>


        </div>
    )
}
