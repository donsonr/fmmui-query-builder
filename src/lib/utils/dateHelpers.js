export const calculateDateRange = (dateValue) => {
    if (typeof dateValue !== 'object' || dateValue === null) return { start: '', end: '' };
    const { period, n, unit } = dateValue;
    const now = new Date();
    let start, end;

    const formatDate = d => d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : '';

    if (period === 'Current') {
        start = new Date(now);
        end = new Date(now);
        switch (unit) {
            case 'Hours': start.setMinutes(0,0,0); end.setMinutes(59,59,999); break;
            case 'Days': start.setHours(0,0,0,0); end.setHours(23,59,59,999); break;
            case 'Weeks': { const d = now.getDay(); start.setDate(now.getDate() - d); end.setDate(now.getDate() + (6-d)); start.setHours(0,0,0,0); end.setHours(23,59,59,999); break; }
            case 'Months': start = new Date(now.getFullYear(), now.getMonth(), 1); end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999); break;
            case 'Quarters': { const q = Math.floor(now.getMonth() / 3); start = new Date(now.getFullYear(), q*3, 1); end = new Date(now.getFullYear(), q*3 + 3, 0, 23, 59, 59, 999); break; }
            case 'Years': start = new Date(now.getFullYear(), 0, 1); end = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999); break;
        }
        return { start: formatDate(start), end: formatDate(end) };
    }

    const num = n || 1;
    if (period === 'Last') {
        end = new Date(now);
        start = new Date(now);
        switch (unit) {
            case 'Hours': start.setHours(start.getHours() - num); break;
            case 'Days': start.setDate(start.getDate() - num); break;
            case 'Weeks': start.setDate(start.getDate() - num * 7); break;
            case 'Months': start.setMonth(start.getMonth() - num); break;
            case 'Quarters': start.setMonth(start.getMonth() - num * 3); break;
            case 'Years': start.setFullYear(start.getFullYear() - num); break;
        }
        return { start: formatDate(start), end: formatDate(end) };
    }
    
    if (period === 'Next') {
        start = new Date(now);
        end = new Date(now);
        switch (unit) {
            case 'Hours': end.setHours(end.getHours() + num); break;
            case 'Days': end.setDate(end.getDate() + num); break;
            case 'Weeks': end.setDate(end.getDate() + num * 7); break;
            case 'Months': end.setMonth(end.getMonth() + num); break;
            case 'Quarters': end.setMonth(end.getMonth() + num * 3); break;
            case 'Years': end.setFullYear(end.getFullYear() + num); break;
        }
         return { start: formatDate(start), end: formatDate(end) };
    }
    return {start: '', end: ''};
};

export const convertTo24Hour = (time12h) => {
    if (!time12h) return '';
    const [time, modifier] = time12h.split(' ');
    let [hours, minutes] = time.split(':');
    if (hours === '12') {
        hours = '00';
    }
    if (modifier === 'PM') {
        hours = parseInt(hours, 10) + 12;
    }
    return `${String(hours).padStart(2, '0')}:${minutes}`;
};

export const convertTo12Hour = (time24h) => {
    if (!time24h) return '';
    const [hours, minutes] = time24h.split(':');
    const h = parseInt(hours, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    let formattedHours = h % 12;
    formattedHours = formattedHours ? formattedHours : 12;
    return `${String(formattedHours).padStart(2, '0')}:${minutes} ${ampm}`;
};
