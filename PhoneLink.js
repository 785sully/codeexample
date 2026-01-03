import React from 'react'
import Link from '@material-ui/core/Link'
import { formatPhone, handleMultiValue } from 'services/utils'

const phoneLinkFormatter = (value, index = 0, ismultiple) => {
    if (!value.length) return ''
    return (
        <Link
            key={`${value}-${index}`}
            style={
                ismultiple
                    ? { display: 'block', whiteSpace: 'nowrap' }
                    : { whiteSpace: 'nowrap' }
            }
            href={`tel:${value.replace(/\D/g, '')}`}
        >
            {formatPhone(value)}
        </Link>
    )
}
const PhoneLink = ({ value }) => handleMultiValue(value, phoneLinkFormatter)

export default PhoneLink
