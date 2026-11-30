const path = require('path')
const { EventEmitter } = require('events')


const firstUserArg = process.argv[2]
const secondUserArg = process.argv[3]
const calcName = process.argv[4]

const newEmitter = new EventEmitter()

newEmitter.on('add', (a, b) => {
    const { add } = require(path.join(__dirname, 'add.js'))
    const result = add(a, b)
    console.log(result)
})

newEmitter.on('multiply', (a, b) => {
    const { multiply } = require(path.join(__dirname, 'multiply.js'))
    const result = multiply(a, b)
    console.log(result)
})

newEmitter.on('divide', (a, b) => {
    const { divide } = require(path.join(__dirname, 'divide.js'))
    const result = divide(a, b)
    console.log(result)
})

newEmitter.on('subtract', (a, b) => {
    const { subtract } = require(path.join(__dirname, 'subtract.js'))
    const result = subtract(a, b)
    console.log(result)
})

newEmitter.emit(calcName, firstUserArg, secondUserArg)
