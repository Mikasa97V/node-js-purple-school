const { compute } = require('./compute')

process.on('message', (msg) => {
    let result
    
    try {
        result = compute(msg)
    } catch (err) {
        process.send({ error: err.message }, () => process.disconnect())
        return
    }

    process.send(result, () => process.disconnect())
})