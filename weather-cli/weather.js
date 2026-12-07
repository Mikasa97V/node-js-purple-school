#!/usr/bin/env node
import { getArgs } from './helpers/args.js'
import { printHelp, printSuccess, printError } from './services/log.service.js'
import { saveKeyValue, DICTIONARY } from './services/storage.service.js'
import { getWeather } from './services/api.services.js'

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


const initCLI = () => {
    const args = getArgs(process.argv)

    if (args.h) {
        printHelp()
    }
    if (args.s) {

    }
    if (args.t) {
        return saveToken(args.t)
    }

    getWeather('Moscow')
}

initCLI()