const path = require('path')

// const nodePath = process.argv[0]
// const appPath = process.argv[1]
const firstUserArg = process.argv[2]
const secondUserArg = process.argv[3]
const calcName = process.argv[4]

if (calcName === 'add') {
    const { add } = require(path.join(__dirname, 'add.js'))
    const result = add(firstUserArg, secondUserArg)
    console.log(result)
} else if (calcName === 'multiply') {
    const { multiply } = require(path.join(__dirname, 'multiply.js'))
    const result = multiply(firstUserArg, secondUserArg)
    console.log(result)
} else if (calcName === 'subtract') {
    const { subtract } = require(path.join(__dirname, 'subtract.js'))
    const result = subtract(firstUserArg, secondUserArg)
    console.log(result)
} else if (calcName === 'divide') {
    const { divide } = require(path.join(__dirname, 'divide.js'))
    const result = divide(firstUserArg, secondUserArg)
    console.log(result)
} else {
    console.log('Неверное название операции')
}
