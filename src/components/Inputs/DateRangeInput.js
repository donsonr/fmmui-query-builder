import React from 'react';
import { Select, MenuItem, TextField } from '@mui/material';
import { Box } from '@mui/material';

const DateRangeInput = ({ value, onChange, disabled }) => {
    const period = value?.period || 'Current';
    const n = value?.n === undefined ? 1 : value.n;
    const unit = value?.unit || 'Days';

    const handlePartChange = (part, val) => {
        onChange({
            period,
            n,
            unit,
            [part]: val
        });
    };
    
    const isNDisabled = period === 'Current' || disabled;

    return (
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Select
                value={period}
                onChange={(e) => handlePartChange('period', e.target.value)}
                disabled={disabled}
                size="small"
                sx={{ minWidth: 100 }}
            >
                <MenuItem value="Current">Current</MenuItem>
                <MenuItem value="Last">Last</MenuItem>
                <MenuItem value="Next">Next</MenuItem>
            </Select>
            <TextField
                type="number"
                value={n}
                onChange={(e) => handlePartChange('n', parseInt(e.target.value, 10) || 1)}
                disabled={isNDisabled}
                inputProps={{ min: 1 }}
                size="small"
                sx={{ width: 70 }}
            />
            <Select
                value={unit}
                onChange={(e) => handlePartChange('unit', e.target.value)}
                disabled={disabled}
                size="small"
                sx={{ minWidth: 100 }}
            >
                <MenuItem value="Hours">Hours</MenuItem>
                <MenuItem value="Days">Days</MenuItem>
                <MenuItem value="Weeks">Weeks</MenuItem>
                <MenuItem value="Months">Months</MenuItem>
                <MenuItem value="Quarters">Quarters</MenuItem>
                <MenuItem value="Years">Years</MenuItem>
            </Select>
        </Box>
    );
};

export default DateRangeInput;
