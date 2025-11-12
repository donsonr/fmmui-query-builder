export const operatorMap = {
    text: ['contains','=', 'does not contain', 'starts with', 'ends with', 'is null'],
    number: ['=', '<>', '>', '>=', '<', '<=', 'is null'],
    date: ['on', 'on or before', 'on or after', 'between', 'not between', 'in', 'not in', 'is null'],
    dropdown: ['in', 'not in', 'is null'],
    default: ['contains','=', 'does not contain', 'starts with', 'ends with', 'is null'],
};

// Helper function to normalize operator case for matching
export const normalizeOperator = (operator) => {
  if (!operator) return operator;
  // Handle special cases
  const specialCases = {
    'IN': 'in',
    'NOT IN': 'not in',
    'IS NULL': 'is null',
    'IS NOT NULL': 'is not null'
  };
  return specialCases[operator] || operator.toLowerCase();
};

export const mockSchemaTypes = {
    // Users
    'Users.Id': 'number', 'Users.Name': 'text', 'Users.Email': 'text', 'Users.Created At': 'date',
    // Products
    'Products.Product Id': 'number', 'Products.Product Name': 'text', 'Products.Price': 'number', 'Products.Category Id': 'number', 'Products.Stock Quantity': 'number', 'Products.Last Updated': 'date',
    // Orders
    'Orders.Order Id': 'number', 'Orders.User Id': 'number', 'Orders.Total Amount': 'number', 'Orders.Status': 'text', 'Orders.Shipping Address': 'text', 'Orders.Order Date': 'date',
    // Interaction
    'Interaction.Interaction Priority': 'text', 'Interaction.Ai Status': 'text', 'Interaction.Contact': 'text', 'Interaction.City': 'text', 'Interaction.Priority': 'text', 'Interaction.Ai Response': 'text',
    // Tickets
    'Tickets.Ticket Id': 'number', 'Tickets.Subject': 'text', 'Tickets.Description': 'text', 'Tickets.Status': 'dropdown', 'Tickets.Priority': 'dropdown', 'Tickets.Requester Id': 'number', 'Tickets.Creation Date': 'date', 'Tickets.Resolution Date': 'date',
    // Customers
    'Customers.Customer Id': 'number', 'Customers.Customer Name': 'text', 'Customers.Email': 'text', 'Customers.Phone': 'text', 'Customers.Street': 'text', 'Customers.City': 'text', 'Customers.State': 'text', 'Customers.Zip Code': 'text',
    // Employees
    'Employees.Employee Id': 'number', 'Employees.Employee Name': 'text', 'Employees.Department': 'text', 'Employees.Position': 'text', 'Employees.Email': 'text', 'Employees.Phone': 'text', 'Employees.Address': 'text',
    // Categories
    'Categories.Category Id': 'number', 'Categories.Category Name': 'text', 'Categories.Description': 'text',
    // Inventory
    'Inventory.Product Id': 'number', 'Inventory.Quantity': 'number', 'Inventory.Warehouse Location': 'text',
    // Payments
    'Payments.Payment Id': 'number', 'Payments.Amount': 'number', 'Payments.Date': 'date', 'Payments.Method': 'text',
    // Transactions
    'Transactions.Transaction Id': 'number', 'Transactions.Customer Id': 'number', 'Transactions.Amount': 'number', 'Transactions.Date': 'date',
    // Projects
    'Projects.Project Id': 'number', 'Projects.Project Name': 'text', 'Projects.Start Date': 'date', 'Projects.End Date': 'date',
    // Tasks
    'Tasks.Task Id': 'number', 'Tasks.Task Name': 'text', 'Tasks.Assignee': 'text', 'Tasks.Due Date': 'date',
    // Documents
    'Documents.Document Id': 'number', 'Documents.Document Name': 'text', 'Documents.Type': 'text', 'Documents.Size': 'number',
    // Comments
    'Comments.Comment Id': 'number', 'Comments.Comment Text': 'text', 'Comments.Author': 'text', 'Comments.Created Date': 'date',
    // Attachments
    'Attachments.Attachment Id': 'number', 'Attachments.File Name': 'text', 'Attachments.File Type': 'text', 'Attachments.File Size': 'number',
    // Companies
    'Companies.Company Id': 'number', 'Companies.Company Name': 'text', 'Companies.Industry': 'text', 'Companies.Address': 'text',
    // Contracts
    'Contracts.Contract Id': 'number', 'Contracts.Start Date': 'date', 'Contracts.End Date': 'date', 'Contracts.Value': 'number',
    // Invoices
    'Invoices.Invoice Id': 'number', 'Invoices.Amount': 'number', 'Invoices.Due Date': 'date', 'Invoices.Status': 'text',
    // Reports
    'Reports.Report Id': 'number', 'Reports.Report Name': 'text', 'Reports.Generated Date': 'date', 'Reports.Type': 'text',
    // Analytics
    'Analytics.Metric Id': 'number', 'Analytics.Metric Name': 'text', 'Analytics.Value': 'number', 'Analytics.Date': 'date',
    // Locations
    'Locations.Location Id': 'number', 'Locations.Location Name': 'text', 'Locations.Address': 'text', 'Locations.City': 'text',
    // Assets
    'Assets.Asset Id': 'number', 'Assets.Asset Name': 'text', 'Assets.Type': 'text', 'Assets.Value': 'number'
};

export const fieldSpecificOptions = {
    'Tickets.Status': [
        'New', 'Open', 'In Progress', 'Pending', 'Resolved', 'Closed', 'On Hold', 'Cancelled', 'Reopened', 'Escalated', 
        'Waiting for Customer', 'Waiting for Internal', 'Awaiting Response', 'Assigned', 'Unassigned', 'Under Review', 
        'Needs Information', 'Complete', 'Incomplete', 'Approved', 'Rejected', 'Draft', 'Submitted', 'Processing', 
        'Awaiting Approval', 'Awaiting Assignment', 'In Queue', 'Active', 'Inactive', 'Blocked', 'Unblocked', 'Verified', 
        'Pending Verification', 'Needs Action', 'Follow Up Required', 'Overdue', 'On Time', 'Upcoming', 'Scheduled', 
        'Completed', 'Failed', 'Success', 'Error', 'Warning', 'Info', 'Critical', 'High Priority', 'Low Priority', 
        'Normal Priority', 'Urgent', 'Escalation Required', 'De-escalated', 'Customer Action Required', 'Internal Action Required', 
        'External Action Required', 'Awaiting Response', 'Responded', 'No Response', 'Closed - Resolved', 'Closed - Unresolved', 
        'Archived', 'Deleted', 'Restored', 'Merged', 'Split', 'Duplicated', 'Transferred', 'Assigned to Team', 'Assigned to Individual', 
        'Available', 'Unavailable', 'Busy', 'Idle', 'Online', 'Offline', 'Active Session', 'Inactive Session', 'Logged In', 
        'Logged Out', 'Locked', 'Unlocked', 'Suspended', 'Activated', 'Deactivated', 'Enabled', 'Disabled', 'Pending Activation', 
        'Pending Deactivation', 'Expired', 'Valid', 'Invalid', 'Renewed', 'Cancelled', 'Terminated', 'Extended', 'Modified', 
        'Unmodified', 'Updated', 'Not Updated', 'Synced', 'Out of Sync', 'Stale', 'Fresh', 'Current', 'Outdated','Last'
    ],
    'Tickets.Priority': ['Low', 'Medium', 'High', 'Urgent']
};

export const operatorSqlMap = {
    'on': '=',
    'on or before': '<=',
    'on or after': '>=',
    'between': 'BETWEEN',
    'not between': 'NOT BETWEEN',
    'is null': 'IS NULL',
    'contains': 'LIKE',
    'in': 'IN',
    'not in': 'NOT IN'
};
