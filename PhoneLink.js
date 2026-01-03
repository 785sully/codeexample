import React from 'react'
import Link from '@material-ui/core/Link'

const phoneLinkFormatter = (value) => {
    const phoneRegex =
        /^(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}$/

    if (phoneRegex.test(value))
        return (
            <Link
                style={{ display: 'block', whiteSpace: 'nowrap' }}
                href={`tel:${value.replace(/\D/g, '')}`}
            >
                {value}
            </Link>
        )
    return value
}

const PhoneLink = ({ value }) => {
    // multiple phone values
    if (value.includes(',')) {
        const multiValue = value.split(',')
        return multiValue.map((item) => phoneLinkFormatter(item.trim()))
    } else return phoneLinkFormatter(value)
}

export default PhoneLink
