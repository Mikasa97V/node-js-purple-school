import { getKeyValue, DICTIONARY } from './storage.service.js'
import axios from 'axios'

const getGeoCode = async (token, city) => {

    const { data } = await axios.get('https://api.openweathermap.org/geo/1.0/direct', {
        params: {
            q: city,
            appid: token
        }
    })

    return data
}


const getWeather = async (city) => {
    const token = process.env.TOKEN ??  await getKeyValue(DICTIONARY.token)
    if (!token) {
        throw new Error('Не задан ключ API (openweathermap), задайте его через команду -t [API_KEY]')
    }

    const geoCode = await getGeoCode(token, city)
   
    const { data } = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
        params: {
            q: city,
            appid: token,
            lat: geoCode?.[0]?.lat,
            lon: geoCode?.[0]?.lon,
            lang: 'ru',
            units: 'metric',
        }
    })

    return data
}


const getIcon = (icon) => {
    switch (icon.slice(0, -1)) {
        case '01':
            return '☀️'
        case '02':
            return '🌤'
        case '03':
            return '☁️'
        case '04':
            return '☁️'
        case '09':
            return '🌧'
        case '10':
            return '🌦'
        case '11':
            return '⛈'
        case '13':
            return '❄️'
        case '50':
            return '🌫'
            
    }
}

export { getWeather, getIcon }