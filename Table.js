import React from 'react'
import Table from 'components/Table'
import {
    fp,
    handleMultiValue,
    formatISOTime,
    formatISODate,
} from 'services/utils'
import PhoneLink from 'components/Controls/PhoneLink'

const valueWrapper = (value, index = 0) => (
    <div
        key={`${value}-${index}`}
        style={{ display: 'block', whiteSpace: 'nowrap' }}
    >
        {value}
    </div>
)
const wrappedFormattedDate = (value) => valueWrapper(formatISODate(value))
const wrappedFormattedTime = (value) => valueWrapper(formatISOTime(value))

const getDates = (value) => handleMultiValue(value, wrappedFormattedDate)
const getTimes = (value) => handleMultiValue(value, wrappedFormattedTime)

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
                return getDates(value)
            case 'time':
                // we currently only support this for date or time data (time being in a 00:00:00 format)
                return getTimes(value)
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
