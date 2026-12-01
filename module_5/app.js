const { Worker } = require('worker_threads')
const { performance, PerformanceObserver} = require('perf_hooks')
const { workerData } = require('worker_threads')
const { fork } = require('child_process')

const performanceObserver = new PerformanceObserver((items) => {
    items.getEntries().forEach((entry) => {
        console.log(`${entry.name}: ${entry.duration}`)
    })
})

performanceObserver.observe({ entryTypes: ['measure'] })

const workerFunction = (array) => {
    return new Promise((resolve, reject) => {
        performance.mark('workerStart')

        const worker = new Worker('./worker.js', {
            workerData: { array }
        })

        worker.on('message', (msg) => {
            performance.mark('workerEnd')
            performance.measure('worker', 'workerStart', 'workerEnd')
            resolve(msg)
        })
    })
}

const forkFunction = (array) => {
    return new Promise((resolve, reject) => {
        performance.mark('forkStart')

        const forkProcess = fork('./fork.js')

        forkProcess.send({ array })
        forkProcess.on('message', (msg) => {
            performance.mark('forkEnd')
            performance.measure('fork', 'forkStart', 'forkEnd')
            resolve(msg)
        })
    })
}

const main = async () => {
    await workerFunction([25, 19, 48, 30])
    await forkFunction([25, 19, 48, 30])
}


main()