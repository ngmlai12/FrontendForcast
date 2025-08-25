export interface ForecastDto {
    list:    List[];
    city:    City;
}

export interface City {
    id:         number;
    name:       string;
}

export interface List {
    dt:         number;
    main:       Main;
    weather:    Weather[];
}

export interface Main {
    temp:       number;
    temp_min:   number;
    temp_max:   number;
    humidity:   number;
}

export interface Weather {
    icon:        string;
}
