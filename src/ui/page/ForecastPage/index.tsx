import 'bootstrap/dist/css/bootstrap.min.css';
import "./Style.css";
import {Container} from "react-bootstrap";
import ForecastTitleName from "./component/ForecastTitleName.tsx";
import ForecastTable from "./component/ForecastTable.tsx";
import ForecastTitlePlace from "./component/ForecastTitlePlace.tsx";
import {useEffect, useState} from "react";
import type {ForecastDto} from "../../../data/openWeather/forecastDto.type.ts";
import LoadingContainer from "./component/LoadingContainer.tsx";
import {getForecastApi} from "../../../api/ForecastApi.tsx";

export default function ForecastPage() {

    const [forecastDto, setforecastDto] = useState<ForecastDto[] | undefined>(undefined);
    const [lastUpdateTime, setLastUpdateTime] = useState<Date | undefined>(undefined);
    const [isLoading, setLoading] = useState(true);
    const [isError, setIsError] = useState(false);

    const fetchForecastDto = async () => {
        try {
            const responseData = await getForecastApi();
            setforecastDto(responseData);
            setLastUpdateTime(new Date());
            setLoading(false);
        } catch {
            setIsError(true);
        }
    }

    useEffect(() => {
        fetchForecastDto();
    }, []);

    return (
        <Container>
            <ForecastTitleName
                forecastDto={forecastDto}
                lastUpdateTime={lastUpdateTime}
                isError={isError}
                isLoading={isLoading}
            />
            <ForecastTitlePlace
                forecastDto={forecastDto}
                isLoading={isLoading}
            />
            {
                (!isLoading && forecastDto && !isError)
                    ? <ForecastTable forecastDto={forecastDto}
                                     isLoading={isLoading}
                                     isError={isError}/>
                    : isError
                        ? (
                            <div>
                                Error
                            </div>
                        ) : (
                            <LoadingContainer/>
                        )
            }
        </Container>
    )
}