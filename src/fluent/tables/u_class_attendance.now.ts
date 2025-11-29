import '@servicenow/sdk/global'
import { Table, StringColumn, DateColumn, ChoiceColumn, ReferenceColumn } from '@servicenow/sdk/core'

// Class Attendance table to store attendance records
export const x_1603224_class_at_u_class_attendance = Table({
    name: 'x_1603224_class_at_u_class_attendance',
    label: 'Class Attendance',
    schema: {
        u_student: ReferenceColumn({
            label: 'Student',
            referenceTable: 'sys_user',
            mandatory: true
        }),
        u_class: StringColumn({
            label: 'Class',
            maxLength: 50,
            mandatory: true,
            choices: {
                class_6a: { label: 'Class 6A', sequence: 0 },
                class_6b: { label: 'Class 6B', sequence: 1 },
                class_7a: { label: 'Class 7A', sequence: 2 },
                class_7b: { label: 'Class 7B', sequence: 3 },
                class_8a: { label: 'Class 8A', sequence: 4 },
                class_8b: { label: 'Class 8B', sequence: 5 },
                class_9a: { label: 'Class 9A', sequence: 6 },
                class_9b: { label: 'Class 9B', sequence: 7 },
                class_10a: { label: 'Class 10A', sequence: 8 },
                class_10b: { label: 'Class 10B', sequence: 9 }
            },
            dropdown: 'dropdown_without_none'
        }),
        u_subject: StringColumn({
            label: 'Subject',
            maxLength: 50,
            mandatory: true,
            choices: {
                mathematics: { label: 'Mathematics', sequence: 0 },
                english: { label: 'English', sequence: 1 },
                science: { label: 'Science', sequence: 2 },
                history: { label: 'History', sequence: 3 },
                geography: { label: 'Geography', sequence: 4 },
                physics: { label: 'Physics', sequence: 5 },
                chemistry: { label: 'Chemistry', sequence: 6 },
                biology: { label: 'Biology', sequence: 7 },
                computer_science: { label: 'Computer Science', sequence: 8 },
                physical_education: { label: 'Physical Education', sequence: 9 }
            },
            dropdown: 'dropdown_without_none'
        }),
        u_date: DateColumn({
            label: 'Date',
            mandatory: true
        }),
        u_status: ChoiceColumn({
            label: 'Attendance Status',
            mandatory: true,
            choices: {
                present: { label: 'Present', sequence: 0 },
                absent: { label: 'Absent', sequence: 1 },
                late: { label: 'Late', sequence: 2 }
            },
            dropdown: 'dropdown_without_none'
        }),
        u_marked_by: ReferenceColumn({
            label: 'Teacher',
            referenceTable: 'sys_user',
            mandatory: true
        })
    },
    actions: ['create', 'read', 'update', 'delete'],
    allow_web_service_access: true,
    accessible_from: 'package_private',
    caller_access: 'tracking',
    extensible: false,
    audit: true
})