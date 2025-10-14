import React from 'react'
import TableHeader from '../../../../components/JobPostingResuable/TableHeader';

const Header = ({
    title,
    filters,
    setFilters,
}) => {
    return (
        <TableHeader 
            title={title}
            filters={filters}
            setFilters={setFilters}
        />
    )
}

export default Header