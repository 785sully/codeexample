export const formatISOTime = (time) => {
    try {
        const [hour, minute] = time
            .split('T') //if a date-time is passed it will have a T in it demarkating the data & time
            .pop()
            .split(':')
            .map((time) => parseInt(time, 10))
        if (typeof minute !== 'number') return ''
        const period = hour > 11 ? ' PM' : ' AM'
        return `${hour > 12 ? hour - 12 : hour === 0 ? 12 : hour}:${
            minute < 10 ? `0${minute}` : minute
        }${period}`
    } catch (e) {
        return ''
    }
}

export const formatISODate = (time) => {
    try {
        const [, year, month, day] = /(\d{4})-(\d{2})-(\d{2})/.exec(time)
        return `${month}/${day}/${year}`
    } catch (e) {
        return ''
    }
}

// assumes multiple values are a string with comma separated values
export const handleMultiValue = (value, formatFunction) => {
    if (!value) return ''
    if (value.includes(',')) {
        const multiValue = value.split(',')
        return multiValue.map((item, index) =>
            // added third argument of 'isMultiple' variable so we can have multiple specific styling in the formatFunctions
            formatFunction(item.trim(), index, true)
        )
    } else return formatFunction(value, 0, false)
}
