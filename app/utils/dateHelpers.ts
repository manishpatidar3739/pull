
export const getDateRangeParams = (range: string) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let startDate = null;
    let endDate = null;

    const formatDate = (date: Date) => {
        return date.toISOString().split('T')[0];
    };

    switch (range) {
        case 'today':
            startDate = formatDate(today);
            endDate = formatDate(today); // or don't send end_date to imply "until now"
            break;
        case 'yesterday':
            const yesterday = new Date(today);
            yesterday.setDate(yesterday.getDate() - 1);
            startDate = formatDate(yesterday);
            endDate = formatDate(yesterday);
            break;
        case 'last_7_days':
            const last7 = new Date(today);
            last7.setDate(last7.getDate() - 6);
            startDate = formatDate(last7);
            endDate = formatDate(today);
            break;
        case 'this_week':
            // Assuming week starts on Monday or Sunday? Let's assume simple "last 7 days" behavior or check day of week
            // Usually 'this_week' means from Monday to Now
            const day = today.getDay(); // 0 is Sunday
            const diff = today.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
            const monday = new Date(today.setDate(diff));
            startDate = formatDate(monday);
            endDate = formatDate(now);
            break;
        case 'last_week':
            const lastWeekStart = new Date(today);
            lastWeekStart.setDate(today.getDate() - today.getDay() - 6);
            const lastWeekEnd = new Date(today);
            lastWeekEnd.setDate(today.getDate() - today.getDay());
            startDate = formatDate(lastWeekStart);
            endDate = formatDate(lastWeekEnd);
            break;
        case 'this_month':
            const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
            startDate = formatDate(firstDay);
            endDate = formatDate(today);
            break;
        case 'last_month':
            const firstDayLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
            const lastDayLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            startDate = formatDate(firstDayLastMonth);
            endDate = formatDate(lastDayLastMonth);
            break;
        case 'last_30_days':
            const last30 = new Date(today);
            last30.setDate(last30.getDate() - 29);
            startDate = formatDate(last30);
            endDate = formatDate(today);
            break;
        case 'all_time':
        default:
            return {};
    }

    return { start_date: startDate, end_date: endDate };
};

export const formatChatTimestamp = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();

    const isToday = date.getDate() === now.getDate() &&
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear();

    if (isToday) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
    }

    const diffMs = now.getTime() - date.getTime();
    if (diffMs < 0) return 'Just now';

    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays < 7) {
        return `${diffDays === 0 ? 1 : diffDays}d ago`;
    }

    const diffWeeks = Math.floor(diffDays / 7);
    return `${diffWeeks}w ago`;
};

export const formatRelativeTimestamp = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();

    // Check if it's today
    const isToday = date.getDate() === now.getDate() &&
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear();

    const hours = date.getHours() % 12 || 12;
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = date.getHours() >= 12 ? 'pm' : 'am';
    const timeStr = `${hours.toString().padStart(2, '0')}:${minutes} ${ampm}`;

    if (isToday) {
        return `Today | ${timeStr}`;
    } else {
        const day = date.getDate();
        const month = date.toLocaleDateString('en-US', { month: 'short' });
        const year = date.getFullYear();
        return `${day} ${month}, ${year} | ${timeStr}`;
    }
};
