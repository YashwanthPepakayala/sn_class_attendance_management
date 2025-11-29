import '@servicenow/sdk/global'
import { default_view } from '@servicenow/sdk/core'

// Create the default form for attendance records
export const attendanceForm = {
    table: 'x_1603224_class_at_u_class_attendance',
    view: default_view,
    sections: [
        {
            $id: Now.ID['attendance_form_section_1'],
            caption: '', // First section caption MUST BE empty
            fields: [
                ['u_student', 'u_marked_by'],
                ['u_class', 'u_subject'],
                ['u_date', 'u_status']
            ]
        },
        {
            $id: Now.ID['attendance_form_section_2'],
            caption: 'System Information',
            fields: [
                ['sys_created_on', 'sys_created_by'],
                ['sys_updated_on', 'sys_updated_by']
            ]
        }
    ]
}