import React, { useMemo } from 'react';
import { TextField, IconButton, Box } from '@mui/material';
import { AccessTime, Close } from '@mui/icons-material';
import { convertTo24Hour, convertTo12Hour } from '../../lib/utils/dateHelpers';

const DateTimePicker = ({ value, onChange, disabled }) => {
    const date = value?.date || '';
    const time = value?.time || null;
    
    const handleDateChange = (e) => {
        const dateValue = e.target.value;
        if (!dateValue) {
            onChange({ date: '', time });
            return;
        }
        const [year, month, day] = dateValue.split('-');
        onChange({ date: `${month}/${day}/${year}`, time });
    };

    const handleTimeChange = (e) => {
         const time24h = e.target.value;
         if (!time24h) {
             onChange({ date, time: null });
             return;
         }
         onChange({ date, time: convertTo12Hour(time24h) });
    };

    const handleAddTime = () => {
        onChange({ date, time: '12:00 AM' });
    };

    const handleRemoveTime = () => {
        onChange({ date, time: null });
    };

    const dateForInput = useMemo(() => {
        if (!date) return '';
        const parts = date.split('/');
        if (parts.length === 3) {
            const [month, day, year] = parts;
             if (year && year.length === 4) {
                 return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            }
        }
        return '';
    }, [date]);
    
    const timeForInput = useMemo(() => convertTo24Hour(time), [time]);

    return (
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <TextField
                type="date"
                value={dateForInput}
                onChange={handleDateChange}
                disabled={disabled}
                size="small"
                fullWidth
            />
            {time === null ? (
                <IconButton onClick={handleAddTime} disabled={disabled} size="small" color="primary" aria-label="Add time">
                    <AccessTime />
                </IconButton>
            ) : (
                <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
                    <TextField
                        type="time"
                        value={timeForInput}
                        onChange={handleTimeChange}
                        disabled={disabled}
                        size="small"
                        aria-label="Select time"
                        sx={{ width: 120 }}
                    />
                    <IconButton onClick={handleRemoveTime} disabled={disabled} size="small" color="error" aria-label="Remove time">
                        <Close />
                    </IconButton>
                </Box>
            )}
        </Box>
    );
};

export default DateTimePicker;
