import React, { useState, useRef } from 'react';
import { Autocomplete, TextField, Chip, Checkbox, Popover, IconButton, Button, Paper, Box, Typography } from '@mui/material';
import { CheckBox, CheckBoxOutlineBlank, Close } from '@mui/icons-material';

const icon = <CheckBoxOutlineBlank fontSize="small" />;
const checkedIcon = <CheckBox fontSize="small" />;

const MultiSelectDropdown = ({ options, value, onChange, placeholder, disabled, onError }) => {
    const selectedValues = Array.isArray(value) ? value : [];
    const [showDialog, setShowDialog] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const autocompleteRef = useRef(null);
    const buttonRef = useRef(null);
    const textFieldRef = useRef(null);
    const dialogContentRef = useRef(null);
    const previousFocusRef = useRef(null);
    const MAX_SELECTION_LIMIT = 100;
    
    // Calculate which chips to display based on 40 character limit
    const getDisplayChips = (values) => {
        if (values.length === 0) return { displayChips: [], remainingCount: 0 };
        
        const MAX_DISPLAY_LENGTH = 40;
        let totalLength = 0;
        const displayChips = [];
        
        for (let i = 0; i < values.length; i++) {
            const chipLength = values[i].length;
            if (totalLength + chipLength > MAX_DISPLAY_LENGTH) {
                break;
            }
            displayChips.push(values[i]);
            totalLength += chipLength;
        }
        
        const remainingCount = values.length - displayChips.length;
        return { displayChips, remainingCount };
    };
    
    const handleChange = (event, newValue) => {
        if (Array.isArray(newValue) && newValue.length > MAX_SELECTION_LIMIT) {
            // Don't add the value, show error instead
            if (onError) {
                onError(`Maximum of ${MAX_SELECTION_LIMIT} values can be selected.`);
            }
            return; // Don't call onChange, keep previous value
        }
        onChange(newValue);
    };
    
    const handleEllipsisClick = (e) => {
        e.stopPropagation();
        if (!disabled) {
            // Store current focus before opening
            previousFocusRef.current = document.activeElement;
            // Use the TextField as the anchor element
            if (textFieldRef.current) {
                setAnchorEl(textFieldRef.current);
            } else {
                setAnchorEl(e.currentTarget);
            }
            setShowDialog(true);
        }
    };
    
    const handleCloseDialog = () => {
        setShowDialog(false);
        setAnchorEl(null);
        
        // Return focus to the element that opened the dialog
        setTimeout(() => {
            if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
                previousFocusRef.current.focus();
            } else if (textFieldRef.current) {
                textFieldRef.current.focus();
            }
            previousFocusRef.current = null;
        }, 100);
    };

    // Focus management: Move focus to dialog when opened
    React.useEffect(() => {
        if (showDialog && dialogContentRef.current) {
            setTimeout(() => {
                const firstFocusable = dialogContentRef.current?.querySelector(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                if (firstFocusable) {
                    firstFocusable.focus();
                }
            }, 100);
        }
    }, [showDialog]);
    
    const { remainingCount } = getDisplayChips(selectedValues);
    const hasRemainingCount = remainingCount > 0;
    
    return (
        <>
            <Autocomplete
                ref={autocompleteRef}
                multiple
                options={options || []}
                value={selectedValues}
                onChange={handleChange}
                disabled={disabled}
                size="small"
                fullWidth
                disableCloseOnSelect
                aria-label={placeholder || "Select values"}
                aria-multiselectable="true"
                aria-autocomplete="list"
                aria-haspopup="listbox"
                getOptionSelected={(option, value) => value.includes(option)}
                sx={{
                    '& .MuiOutlinedInput-input': {
                        color: 'text.primary',
                    },
                    '& .MuiAutocomplete-inputRoot': {
                        flexWrap: 'nowrap',
                        overflowX: 'hidden',
                    },
                    '& .MuiChip-root': {
                        bgcolor: 'rgb(219 234 254)', // blue-100
                        color: 'rgb(30 64 175)', // blue-800
                        maxWidth: '100%',
                        '& .MuiChip-label': {
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        },
                        '& .MuiChip-deleteIcon': {
                            color: 'rgb(37 99 235)', // blue-600
                            '&:hover': {
                                color: 'rgb(30 64 175)', // blue-800
                            },
                        },
                    },
                }}
                renderInput={(params) => {
                    const { InputProps, ...otherParams } = params;
                    const shouldShowEllipsis = hasRemainingCount;
                    
                    return (
                        <TextField
                            {...otherParams}
                            ref={textFieldRef}
                            placeholder={placeholder}
                            size="small"
                            InputProps={{
                                ...InputProps,
                                endAdornment: shouldShowEllipsis && (
                                    <>
                                        {InputProps.endAdornment}
                        <Button 
                            ref={buttonRef}
                            size="small"
                            onClick={handleEllipsisClick}
                            onMouseDown={(e) => e.stopPropagation()}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    handleEllipsisClick(e);
                                }
                            }}
                            aria-label={`Show ${remainingCount} more selected values`}
                            sx={{
                                minWidth: 'auto',
                                padding: '2px 6px',
                                fontSize: '0.625rem', // 10px
                                color: 'rgb(37 99 235)',
                                fontWeight: 600,
                                '&:hover': {
                                    bgcolor: 'rgba(37, 99, 235, 0.08)',
                                },
                            }}
                        >
                            +{remainingCount}
                        </Button>
                                    </>
                                ),
                            }}
                        />
                    );
                }}
                renderOption={(props, option, { selected }) => (
                    <li {...props}>
                        <Checkbox
                            icon={icon}
                            checkedIcon={checkedIcon}
                            style={{ marginRight: 8 }}
                            checked={selected}
                        />
                        {option}
                    </li>
                )}
                renderTags={(value, getTagProps) => {
                    if (value.length === 0) return null;
                    if (value.length === 1) {
                        return (
                            <Chip
                                label={value[0]}
                                size="small"
                                {...getTagProps({ index: 0 })}
                            />
                        );
                    }
                    
                    const { displayChips, remainingCount } = getDisplayChips(value);
                    
                    return displayChips.map((option, index) => (
                        <Chip
                            key={index}
                            label={option}
                            size="small"
                            {...getTagProps({ index })}
                        />
                    ));
                }}
            />
            <Popover
                open={showDialog}
                anchorEl={anchorEl}
                onClose={handleCloseDialog}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'left',
                }}
                slotProps={{
                    paper: {
                        onKeyDown: (e) => {
                            // Trap focus within popover
                            if (e.key === 'Tab') {
                                const focusableElements = e.currentTarget.querySelectorAll(
                                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                                );
                                const firstElement = focusableElements[0];
                                const lastElement = focusableElements[focusableElements.length - 1];
                                
                                if (e.shiftKey && document.activeElement === firstElement) {
                                    e.preventDefault();
                                    lastElement?.focus();
                                } else if (!e.shiftKey && document.activeElement === lastElement) {
                                    e.preventDefault();
                                    firstElement?.focus();
                                }
                            }
                            // Close on Escape
                            if (e.key === 'Escape') {
                                handleCloseDialog();
                            }
                        }
                    }
                }}
            >
                <Paper 
                    ref={dialogContentRef}
                    role="dialog"
                    aria-label="Select multiple values"
                    aria-modal="true"
                    sx={{ 
                        width: anchorEl ? anchorEl.offsetWidth : 'auto',
                        minWidth: anchorEl ? anchorEl.offsetWidth : 'auto',
                        maxWidth: anchorEl ? anchorEl.offsetWidth : 'auto',
                    }}
                >   
                    <Box sx={{ p: 2 }}>
                        {/* Header */}
                        <Box 
                            sx={{ 
                                display: 'flex', 
                                justifyContent: 'space-between', 
                                alignItems: 'center',
                                mb: 2,
                                pb: 1.5,
                                borderBottom: '1px solid',
                                borderColor: 'divider'
                            }}
                        >
                            <Box>
                                <Typography 
                                    variant="subtitle2" 
                                    sx={{ 
                                        fontWeight: 700,
                                        fontSize: '0.625rem', // 10px
                                        color: 'rgb(30 58 138)', // blue-900 - darker, more prominent
                                        letterSpacing: '0.01em'
                                    }}
                                >
                                    Selected Values ({selectedValues.length}/{MAX_SELECTION_LIMIT})
                                </Typography>
                                {selectedValues.length >= MAX_SELECTION_LIMIT && (
                                    <Typography 
                                        variant="caption" 
                                        sx={{ 
                                            fontSize: '0.5625rem', // 9px
                                            color: 'error.main',
                                            fontWeight: 500
                                        }}
                                    >
                                        Maximum {MAX_SELECTION_LIMIT} selections reached
                                    </Typography>
                                )}
                            </Box>
                            <IconButton
                                size="small"
                                onClick={handleCloseDialog}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        handleCloseDialog();
                                    }
                                }}
                                aria-label="Close popover"
                                sx={{
                                    color: 'rgb(99 102 241)', // indigo-500 - more visible blue
                                    '&:hover': {
                                        bgcolor: 'rgb(224 231 255)', // indigo-100
                                        color: 'rgb(67 56 202)', // indigo-700
                                    }
                                }}
                            >
                                <Close fontSize="small" />
                            </IconButton>
                        </Box>
                        
                        {/* Content */}
                        <Box sx={{ maxHeight: '360px', overflowY: 'auto', overflowX: 'hidden' }}>
                            {selectedValues.length === 0 ? (
                                <Typography 
                                    variant="body2" 
                                    sx={{ 
                                        color: 'text.secondary',
                                        textAlign: 'center',
                                        py: 2
                                    }}
                                >
                                    No values selected
                                </Typography>
                            ) : (
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                    {selectedValues.map((item, index) => (
                                        <Chip
                                            key={index}
                                            label={item}
                                            size="small"
                                            onDelete={() => {
                                                const newValue = selectedValues.filter((_, i) => i !== index);
                                                onChange(newValue);
                                                if (newValue.length === 0) {
                                                    handleCloseDialog();
                                                }
                                            }}
                                            sx={{
                                                bgcolor: 'rgb(219 234 254)', // blue-100
                                                color: 'rgb(30 64 175)', // blue-800
                                                fontWeight: 500,
                                                '& .MuiChip-deleteIcon': {
                                                    color: 'rgb(37 99 235)', // blue-600
                                                    '&:hover': {
                                                        color: 'rgb(30 64 175)', // blue-800
                                                    },
                                                },
                                                '&:hover': {
                                                    bgcolor: 'rgb(191 219 254)', // blue-200
                                                }
                                            }}
                                        />
                                    ))}
                                </Box>
                            )}
                        </Box>
                    </Box>
                </Paper>
            </Popover>
        </>
    );
};

export default MultiSelectDropdown;
