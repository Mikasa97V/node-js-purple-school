const subtract = (a, b) => {
    if (!a || !b) return 'Введите оба числа'
    if (!Number(a) || !Number(b)) return 'Значение должно быть числом'

    return Number(a) - Number(b)
}

module.exports = { subtract }