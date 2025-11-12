export const mockHierarchicalSchema = {
    'Contact': {
        'Notes': {
            'Fields': { fields: ['Notes'] }
        },
        'Patterns': {
            'Pattern Fields': {
                fields: [
                    'City',
                    'Country',
                    'Credit Card',
                    'Credit Card type',
                    'Currency',
                    'Currency type',
                    'Domain',
                    'E-mail address',
                    'Fax Number',
                    'Phone number',
                    'State',
                    'URL',
                    'Zip code'
                ]
            }
        },
        'Properties': {
            'Contact Details': {
                fields: [
                    'Actual value',
                    'Address-City',
                    'Address-Country',
                    'Address-Fax',
                    'Address-Mobile',
                    'Address-Phone1',
                    'Address-Phone2',
                    'Address-State',
                    'Address-Street',
                    'Address-Website',
                    'Address-ZIP',
                    'Base cost',
                    'Block Contact e-mails',
                    'Block incoming SMS',
                    'City/State/Country',
                    'Company Info-Company',
                    'Company Info-Department',
                    'Company Info-Title',
                    'Contact Category',
                    'Contact ID',
                    'Contact priority',
                    'Contact ROI',
                    'Created',
                    'Date of birth',
                    'Default e-mail character set',
                    'Double Opt-In(SMS)',
                    'E-mail',
                    'External datasource',
                    'Full Name-Address1',
                    'Full Name-Address2',
                    'Full Name-Contact Type',
                    'Full Name-First name',
                    'Full Name-Gender',
                    'Full Name-Last name',
                    'Full Name-Middle name',
                    'Full Name-Salutations',
                    'GPA',
                    'Language',
                    'Last Mailer sent on',
                    'Last used in Campaign',
                    'Message type',
                    'Messenger Details-Messenger User - ID',
                    'Name',
                    'No. of Interactions',
                    'Phone',
                    'Portal custom ID',
                    'Preference for Phone Campaigns-Can be called for Campaigns',
                    'Preference for Phone Campaigns-Do not call for any Campaign until',
                    'Previous Experience',
                    'Relationship Manager',
                    'Send Mailers',
                    'Send SMS',
                    'Source',
                    'Time zone',
                    'Total cost',
                    'Viber Details-Viber User - ID',
                    'Whatsapp Details-Whatsapp User - ID'
                ]
            }
        },
        'Team': {
            'Fields': {
                fields: ['Date of last Interaction', 'No. of Interactions', 'Owner', 'Team']
            }
        },
        'Visit': {
            'Engagement': {
                fields: [
                    'Banner ad',
                    'Banner ad clicked',
                    'Browser',
                    'Demo',
                    'Demo clicked',
                    'Downloaded files',
                    'Duration',
                    'Form submitted',
                    'Referrer',
                    'Shopping cart value',
                    'Survey',
                    'URL',
                    'URL in-time',
                    'URL out-time'
                ]
            }
        }
    },
    'Users': {
        'User Details': {
            'Identity': { fields: ['Id', 'Name', 'Email'] },
            'Timestamps': { fields: ['Created At'] },
            'Timest': { fields: ['Created At'] },
            'Long Text Field': { fields: ['This is a very long text field with exactly fifty characters!'] },
            'Duplicate Text Field': { fields: ['This is a very long text field with exactly fifty characters!'] }
        }
    },
    'Products': {
        'Product Information': {
            'Core Info': { fields: ['Product Id', 'Product Name', 'Price'] },
            'Inventory': { fields: ['Category Id', 'Stock Quantity'] }
        },
        'Metadata': {
            'Timestamps': { fields: ['Last Updated'] }
        }
    },
    'Orders': {
        'Order Details': {
            'Primary Info': { fields: ['Order Id', 'User Id', 'Total Amount', 'Status'] },
            'Shipping': { fields: ['Shipping Address'] }
        },
        'Timestamps': {
            'Dates': { fields: ['Order Date'] }
        }
    },
    'Interaction': {
        'Interaction Data': {
            'Details': { fields: ['Interaction Priority', 'Ai Status', 'Contact', 'City', 'Priority', 'Ai Response'] }
        }
    },
    'Tickets': {
        'Ticket Information': {
            'Core Details': { fields: ['Ticket Id', 'Subject', 'Description', 'Requester Id'] },
            'Classification': { fields: ['Status', 'Priority'] }
        },
        'Timestamps': {
            'Dates': { fields: ['Creation Date', 'Resolution Date'] }
        }
    },
    'Orders': {
        'Order Details': {
            'Primary Info': { fields: ['Order Id', 'User Id', 'Total Amount', 'Status'] },
            'Shipping': { fields: ['Shipping Address'] }
        },
        'Timestamps': {
            'Dates': { fields: ['Order Date'] }
        }
    },
    'Customers': {
        'Customer Info': {
            'Basic': { fields: ['Customer Id', 'Customer Name', 'Email', 'Phone'] },
            'Address': { fields: ['Street', 'City', 'State', 'Zip Code'] }
        }
    },
    'Employees': {
        'Employee Details': {
            'Info': { fields: ['Employee Id', 'Employee Name', 'Department', 'Position'] },
            'Contact': { fields: ['Email', 'Phone', 'Address'] }
        }
    },
    'Categories': {
        'Category Info': {
            'Details': { fields: ['Category Id', 'Category Name', 'Description'] }
        }
    },
    'Inventory': {
        'Stock Info': {
            'Details': { fields: ['Product Id', 'Quantity', 'Warehouse Location'] }
        }
    },
    'Payments': {
        'Payment Info': {
            'Details': { fields: ['Payment Id', 'Amount', 'Date', 'Method'] }
        }
    },
    'Transactions': {
        'Transaction Details': {
            'Info': { fields: ['Transaction Id', 'Customer Id', 'Amount', 'Date'] }
        }
    },
    'Projects': {
        'Project Info': {
            'Details': { fields: ['Project Id', 'Project Name', 'Start Date', 'End Date'] }
        }
    },
    'Tasks': {
        'Task Info': {
            'Details': { fields: ['Task Id', 'Task Name', 'Assignee', 'Due Date'] }
        }
    },
    'Documents': {
        'Document Info': {
            'Details': { fields: ['Document Id', 'Document Name', 'Type', 'Size'] }
        }
    },
    'Comments': {
        'Comment Info': {
            'Details': { fields: ['Comment Id', 'Comment Text', 'Author', 'Date'] }
        }
    },
    'Attachments': {
        'Attachment Info': {
            'Details': { fields: ['Attachment Id', 'File Name', 'Size', 'Upload Date'] }
        }
    },
    'Companies': {
        'Company Info': {
            'Details': { fields: ['Company Id', 'Company Name', 'Industry', 'Employee Count'] }
        }
    },
    'Contracts': {
        'Contract Info': {
            'Details': { fields: ['Contract Id', 'Start Date', 'End Date', 'Value'] }
        }
    },
    'Invoices': {
        'Invoice Info': {
            'Details': { fields: ['Invoice Id', 'Invoice Number', 'Amount', 'Due Date'] }
        }
    },
    'Reports': {
        'Report Info': {
            'Details': { fields: ['Report Id', 'Report Name', 'Type', 'Generated Date'] }
        }
    },
    'Analytics': {
        'Analytics Info': {
            'Details': { fields: ['Analytics Id', 'Metric Name', 'Value', 'Date'] }
        }
    },
    'Locations': {
        'Location Info': {
            'Details': { fields: ['Location Id', 'Location Name', 'Address', 'Country'] }
        }
    },
    'Assets': {
        'Asset Info': {
            'Details': { fields: ['Asset Id', 'Asset Name', 'Category', 'Value'] }
        }
    }
};

// Helper to extract a flat list of fields for compatibility
export const getFieldsForObject = (objectName) => {
    const objectSchema = mockHierarchicalSchema[objectName];
    if (!objectSchema) return [];
    let fields = [];
    const recurse = (node) => {
        if (node.fields) {
            fields.push(...node.fields);
        } else {
            Object.values(node).forEach(recurse);
        }
    };
    recurse(objectSchema);
    return fields;
};

export const mockSchema = Object.keys(mockHierarchicalSchema).reduce((acc, key) => {
    acc[key] = getFieldsForObject(key);
    return acc;
}, {});
