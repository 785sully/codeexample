import React from 'react'
import Table from 'components/Table'
import { fp } from 'services/utils'
import PhoneLink from 'components/Controls/PhoneLink'

const ProfileTable = ({ _t, translationKey, section, values }) => {
    const fieldToValue = (field) => {
        const { value, type, emtpyMessage, ...passThrough } = field
        let date = null
        if ((type === 'date' || type === 'time') && value) {
            date = new Date(value)
        }

        switch (type) {
            case 'phoneLink':
                return value ? <PhoneLink value={value} /> : ''
            case 'date':
                if (!value) return ''
                let dateVal = date.getDate()
                if (dateVal < 10) dateVal = '0' + dateVal
                let monthVal = date.getMonth() + 1
                monthVal = monthVal.toString().padStart(2, '0')
                return `${monthVal}/${dateVal}/${date.getFullYear()}`
            case 'time':
                // we currently only support this for date or time data (time being in a 00:00:00 format)
                if (!value) return ''
                const timePattern = /^\d{2}:\d{2}:\d{2}$/
                if (timePattern.test(value)) {
                    const timeBlocks = value.split(':').map((t) => {
                        return parseInt(t)
                    })
                    return `${
                        timeBlocks[0] > 12 ? timeBlocks[0] - 12 : timeBlocks[0]
                    }:${
                        timeBlocks[1] < 10 ? '0' + timeBlocks[1] : timeBlocks[1]
                    } ${timeBlocks[0] <= 12 ? 'AM' : 'PM'}`
                }
                let formatter = new Intl.DateTimeFormat('en-US', {
                    hour: 'numeric',
                    minute: 'numeric',
                    hour12: true,
                })
                let formattedTime = formatter.format(date)
                return formattedTime
            default:
                return ''
        }
    }

    const headings = section.options.fields.map(
        ({ name, isPrimary = false }) => ({
            key: name,
            label: _t[`${translationKey}.profile.${section.key}.${name}`],
            isPrimary: isPrimary,
        })
    )

    const tableRows = fp.map(
        fp.flow(
            fp.map((field) => [field.name, fieldToValue(field)]),
            fp.fromPairs
        )
    )(values)

    return (
        <Table
            headings={headings}
            values={tableRows}
            emptyMessage={_t['label.emptyProfileSectionMessage']}
        />
    )
}

export default ProfileTable
