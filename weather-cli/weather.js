#!/usr/bin/env node
import { getArgs } from './helpers/args.js'
import { printHelp, printSuccess, printError, printWeather } from './services/log.service.js'
import { saveKeyValue, DICTIONARY, getKeyValue } from './services/storage.service.js'
import { getWeather, getIcon } from './services/api.services.js'

const saveToken = async (token) => {
    if (!token.length) {
        printError('Токен не передан')
        return
    }

    try {
        await saveKeyValue(DICTIONARY.token, token)
        printSuccess('Токен сохранен')
    } catch(e) {
        printError(e.message)
    }
}

const saveCity = async (city) => {
    if (!city.length) {
        printError('Название города не передан')
        return
    }

    try {
        await saveKeyValue(DICTIONARY.city, city)
        printSuccess('Город сохранен')
    } catch(e) {
        printError(e.message)
    }
}

const getForcast = async () => {
   try {
    const city = process.env.CITY ?? await getKeyValue(DICTIONARY.city)
    const weather = await getWeather(city)
    printWeather(weather, getIcon(weather?.weather[0].icon))
   } catch(e) {
        if (e?.response?.status == 404) {
            printError('Неворно указан город')
        } else if (e?.response?.status == 401) {
            printError('Неворно указан токен')
        } else {
            printError(e.message)
        }
   }
}


const initCLI = () => {
    const args = getArgs(process.argv)

    if (args.h) {
        printHelp()
    }

    if (args.s) {
        return saveCity(args.s)
    }

    if (args.t) {
        return saveToken(args.t)
    }

    return getForcast()
}

initCLI()