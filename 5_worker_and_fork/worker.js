const { parentPort, workerData } = require('worker_threads')
const { compute } = require('./compute')

parentPort.postMessage(compute(workerData))