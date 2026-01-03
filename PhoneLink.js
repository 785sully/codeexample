import React from 'react'
import Link from '@material-ui/core/Link'
import { CONFIG } from 'services/config'

const PhoneLink = ({ value }) => {
    // Regular expression for common phone number formats
    const phoneRegex =
        /^(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}$/

    if (phoneRegex.test(value))
        return <Link href={`tel:${value.replace(/\D/g, '')}`}>{value}</Link>
    return value
}

export default PhoneLink
