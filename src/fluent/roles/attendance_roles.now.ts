import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

// Teacher role for managing attendance
export const teacherRole = Role({
    $id: Now.ID['teacher_role'],
    name: 'x_1603224_class_at.teacher',
    description: 'Teachers can manage and view attendance for their classes'
})

// Student role for viewing their own attendance
export const studentRole = Role({
    $id: Now.ID['student_role'],
    name: 'x_1603224_class_at.student', 
    description: 'Students can view their own attendance records'
})