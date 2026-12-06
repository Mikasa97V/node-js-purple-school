const { Worker } = require('worker_threads')
const { fork } = require('child_process')
const { performance, PerformanceObserver } = require('perf_hooks')
const os = require('node:os')

const { simpleCount } = require('./compute')

const performanceObserver = new PerformanceObserver((items) => {
    items.getEntries().forEach((entry) => {
        console.log(`${entry.name}: ${entry.duration}`)
    })
})

performanceObserver.observe({ entryTypes: ['measure'] })

function getArray(from, to) {
    const arr = []
    
    for (let i = from; i <= to; i++) arr.push(i)
    
        return arr
}

function splitArray(array) {
    const cpuCount = Math.min(os.availableParallelism(), array.length)
    
    return Array.from({ length: cpuCount }, (_, i) =>
        array.slice(
            Math.floor(i * array.length / cpuCount),
            Math.floor((i + 1) * array.length / cpuCount)
        )
    )
}

function simpleFunction(array) {
    performance.mark('simpleStart')
    
    const result = simpleCount(array)
    
    performance.mark('simpleEnd')
    performance.measure('simple', 'simpleStart', 'simpleEnd')
    
    return result
}

function workerFunction(chunks) {
    performance.mark('workerStart')

    return Promise.all(
        chunks.map((array) => new Promise((resolve, reject) => {
            const worker = new Worker('./worker.js', { workerData: { array } })
            worker.once('message', resolve)
            worker.once('error', reject)
            worker.once('exit', (code) => {
                if (code !== 0) reject(new Error(`worker exited with code ${code}`))
            })
        }))
    ).then((partials) => {
        performance.mark('workerEnd')
        performance.measure('worker', 'workerStart', 'workerEnd')
        return partials.reduce((a, b) => a + b, 0)
    })
}

function forkFunction(chunks) {
    performance.mark('forkStart')

    return Promise.all(
        chunks.map((array) => new Promise((resolve, reject) => {
            const child = fork('./fork.js')

            child.once('message', (msg) => {
                if (msg && typeof msg === 'object' && msg.error) {
                    reject(new Error(msg.error))
                } else {
                    resolve(msg)
                }
            })
            child.once('error', reject)
            child.once('exit', (code) => {
                if (code !== 0) reject(new Error(`fork exited with code ${code}`))
            })

            child.send({ array })
        }))
    ).then((partials) => {
        performance.mark('forkEnd')
        performance.measure('fork', 'forkStart', 'forkEnd')
        return partials.reduce((a, b) => a + b, 0)
    })
}

async function main() {
    const countArray = getArray(1, 300000)
    const chunks = splitArray(countArray)

    const simpleResult = simpleFunction(countArray)
    const workerResult = await workerFunction(chunks)
    const forkResult   = await forkFunction(chunks)

    console.log('\nresults:')
    console.log('simple:', simpleResult)
    console.log('worker:', workerResult)
    console.log('fork:', forkResult)
}

main().catch((err) => {
    console.error('main failed:', err)
    process.exit(1)
})