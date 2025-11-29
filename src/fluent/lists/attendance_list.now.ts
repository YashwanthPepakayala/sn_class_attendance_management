import '@servicenow/sdk/global'
import { default_view } from '@servicenow/sdk/core'

// Create the default list view for attendance records
export const attendanceList = {
    table: 'x_1603224_class_at_u_class_attendance',
    view: default_view,
    columns: [
        { element: 'u_date', position: 0 },
        { element: 'u_class', position: 1 },
        { element: 'u_subject', position: 2 },
        { element: 'u_student', position: 3 },
        { element: 'u_status', position: 4 },
        { element: 'u_marked_by', position: 5 },
        { element: 'sys_created_on', position: 6 }
    ]
}