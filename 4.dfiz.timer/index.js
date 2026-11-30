const fUserArg = process.argv[2]
const sUserArg = process.argv[3]
const tUserArg = process.argv[4]

function timer() {
    let hours = 0
    let minutes = 0
    let seconds = 0

    if (fUserArg?.includes('h')) {
        const number = fUserArg?.split('h')
        hours = Number(number[0]) * 60 * 60 * 1000
    }

    if (sUserArg?.includes('m')) {
        const number = sUserArg?.split('m')
        minutes = Number(number[0]) * 60 * 1000
    }

    if (tUserArg?.includes('s')) {
        const number = tUserArg?.split('s')
        seconds = Number(number[0]) * 1000
    }

    const delay = hours + minutes + seconds

    const timerId = setTimeout(() => {
        console.log('Таймер прозвонил')
    }, delay)
}

timer()