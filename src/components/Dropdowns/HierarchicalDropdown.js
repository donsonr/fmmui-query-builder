import React, { useState, useMemo, useEffect } from 'react';
import { Autocomplete, TextField, ListSubheader, Box, Typography } from '@mui/material';
import { mockHierarchicalSchema } from '../../lib/constants/schema';
import { flattenSchemaForSearch } from '../../lib/utils/hierarchyHelpers';

const HierarchicalDropdown = ({ 
    options, 
    value, 
    onChange, 
    placeholder, 
    disabled 
}) => {
    // Calculate max width needed based on content
    const maxWidth = useMemo(() => {
        const getMaxWidth = (node, level = 0) => {
            let maxLen = 0;
            Object.entries(node).forEach(([key, val]) => {
                const paddedKey = '  '.repeat(level) + key;
                maxLen = Math.max(maxLen, paddedKey.length);
                
                if (val.fields) {
                    val.fields.forEach(field => {
                        const paddedField = '  '.repeat(level + 1) + field;
                        maxLen = Math.max(maxLen, paddedField.length);
                    });
                } else {
                    const childMax = getMaxWidth(val, level + 1);
                    maxLen = Math.max(maxLen, childMax);
                }
            });
            return 52; // Fixed width of 52 characters
        };
        return getMaxWidth(options || {});
    }, [options]);
    const [searchTerm, setSearchTerm] = useState(value || '');
    
    useEffect(() => {
        setSearchTerm(value || '');
    }, [value]);
    
    const flattenedOptions = useMemo(() => {
        return flattenSchemaForSearch(options || {});
    }, [options]);

    const displayOptions = useMemo(() => {
        const selectedFieldEntry = flattenedOptions.find(opt => opt.field === searchTerm);
        
        if (!searchTerm || (selectedFieldEntry && searchTerm === selectedFieldEntry.field)) {
            // Render hierarchical structure when no search term or when searching the exact field name
            const renderTree = (node, level = 0, currentPath = []) => {
                return Object.entries(node).flatMap(([key, val]) => {
                    const newPath = [...currentPath, key];
                    const isTab = level === 0;
                    const displayLevel = isTab ? 0 : level; // Tab is level 0, Group is level 1
                    const header = {
                        groupHeader: true,
                        label: key,
                        level: displayLevel,
                        isTab: isTab,
                        path: newPath.join(' > ')
                    };
                    
                    let children = [];
                    if (val.fields) {
                        children = val.fields.map(field => ({
                            label: field,
                            value: field,
                            path: [...newPath, field].join(' > '),
                            level: displayLevel + 1 // Field is level 2
                        }));
                    } else {
                        children = renderTree(val, level + 1, newPath);
                    }
                    return [header, ...children];
                });
            };
            return renderTree(options);
        } else {
            // Filter flattened options based on search term
            return flattenedOptions.filter(opt =>
                opt.path.toLowerCase().includes(searchTerm.toLowerCase())
            ).map(opt => ({
                label: opt.path, // Display full path: Tab > Group > Field
                value: opt.field,
                path: opt.path,
                level: 0 // No indentation for search results
            }));
        }
    }, [searchTerm, flattenedOptions, options]);

    const handleSelect = (field) => {
        onChange(field);
        setSearchTerm(field);
    };

    const handleInputChange = (event, newInputValue, reason) => {
        setSearchTerm(newInputValue);
    };

    return (
        <Autocomplete
            freeSolo
            value={searchTerm}
            onChange={(event, newValue) => {
                if (typeof newValue === 'string') {
                    onChange(newValue);
                    setSearchTerm('');
                } else if (newValue && newValue.value) {
                    handleSelect(newValue.value);
                }
            }}
            onInputChange={handleInputChange}
            options={displayOptions}
            getOptionLabel={(option) => {
                if (typeof option === 'string') return option;
                // For search results, display the full path; for tree structure, display the label
                return option.path || option.label || option.value || '';
            }}
            isOptionEqualToValue={(option, val) => option.value === val || option.label === val}
            getOptionDisabled={(option) => option.groupHeader || false}
            disabled={disabled}
            size="small"
            fullWidth
            openOnFocus
            aria-label={placeholder || "Select field"}
            aria-autocomplete="list"
            aria-haspopup="listbox"
            aria-expanded={undefined}
            slotProps={{
                popper: {
                    modifiers: [
                        {
                            name: 'preventOverflow',
                            enabled: true,
                        },
                    ],
                    style: {
                        minWidth: '300px', // 52 characters * 8px
                    },
                    placement: 'bottom-start'
                },
                listbox: {
                    sx: {
                        maxHeight: '150px',
                        overflowY: 'scroll',
                        overflowX: 'hidden',
                        minWidth: '300px', // 52 characters * 8px
                        width: 'auto'
                    }
                }
            }}
            sx={{
                '& .MuiOutlinedInput-input': {
                    color: 'text.primary',
                },
            }}
            renderInput={(params) => (
                <TextField
                    {...params}
                    placeholder={placeholder}
                    size="small"
                    fullWidth
                />
            )}
            renderOption={(props, option) => (
                <Box 
                    component="li" 
                    {...props} 
                    sx={{ 
                        pl: 1, // Base padding, actual indentation handled in content
                        whiteSpace: 'nowrap',
                        userSelect: option.groupHeader ? 'none' : 'auto',
                        cursor: option.groupHeader ? 'default' : 'pointer',
                        py: option.groupHeader ? 0.5 : 1
                    }}
                    onClick={(e) => {
                        if (option.groupHeader) {
                            e.preventDefault();
                            e.stopPropagation();
                        } else {
                            props.onClick?.(e);
                        }
                    }}
                >
                    {option.groupHeader ? (
                        <Typography 
                            variant="overline" 
                            sx={{ 
                                fontWeight: option.isTab ? 600 : 700, // Tab: semibold, Group: bold
                                fontSize: '0.625rem', // 10px - consistent sizing
                                textTransform: option.isTab ? 'uppercase' : 'none', // Tab: uppercase, Group: normal
                                color: 'grey.500',
                                pl: option.isTab ? 0 : (option.level === 1 ? '4ch' : '1rem')
                            }}
                        >
                            {option.label}
                        </Typography>
                    ) : (
                        <Box component="span" sx={{ pl: option.level === 2 ? '8ch' : '1rem' }}>
                            {option.label}
                        </Box>
                    )}
                </Box>
            )}
        />
    );
};

export default HierarchicalDropdown;
