const userTime = process.argv.slice(2)
const reg = /^(\d+)([hms])$/ // регулятное выражение чтобы получить последний символ - h, m, s
let timerId = null;

function timer() {
    let timeResult = 0

    userTime.forEach(element => {
        const match = element.match(reg)
        const [, num, unit] = match;

        if (unit === 'h' && Number(num)) {
            timeResult = timeResult + Number(num) * 60 * 60 * 1000
        } else if (unit === 'm' && Number(num)) {
            timeResult = timeResult + Number(num) * 60 * 1000
        } else if (unit === 's' && Number(num)) {
            timeResult = timeResult + Number(num) * 1000
        }
    });

    timerId = setTimeout(() => {
    console.log('Таймер прозвонил');
    timerId = null;   // таймер сам себя «обнулил»
  }, timeResult);
}

timer()