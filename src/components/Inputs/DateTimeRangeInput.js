import React from 'react';
import { Box, Typography } from '@mui/material';
import DateTimePicker from './DateTimePicker';

const DateTimeRangeInput = ({ value, onChange, disabled }) => {
    const startValue = value?.start || { date: '', time: null };
    const endValue = value?.end || { date: '', time: null };

    const handleStartChange = (newStartValue) => {
        onChange({ start: newStartValue, end: endValue });
    };

    const handleEndChange = (newEndValue) => {
        onChange({ start: startValue, end: newEndValue });
    };

    return (
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', width: '100%' }}>
            <Box sx={{ flex: 1 }}>
                <DateTimePicker value={startValue} onChange={handleStartChange} disabled={disabled} />
            </Box>
            <Typography variant="body2" color="text.secondary">and</Typography>
            <Box sx={{ flex: 1 }}>
                <DateTimePicker value={endValue} onChange={handleEndChange} disabled={disabled} />
            </Box>
        </Box>
    );
};

export default DateTimeRangeInput;
