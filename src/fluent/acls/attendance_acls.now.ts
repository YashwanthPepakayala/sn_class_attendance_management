import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { teacherRole, studentRole } from '../roles/attendance_roles.now.ts'

// Teachers can create attendance records
export const attendanceCreateAcl = Acl({
    $id: Now.ID['attendance_create_acl'],
    active: true,
    admin_overrides: true,
    type: 'record',
    table: 'x_1603224_class_at_u_class_attendance',
    operation: 'create',
    roles: [teacherRole]
})

// Teachers can read all attendance records
export const attendanceReadTeacherAcl = Acl({
    $id: Now.ID['attendance_read_teacher_acl'],
    active: true,
    admin_overrides: true,
    type: 'record',
    table: 'x_1603224_class_at_u_class_attendance',
    operation: 'read',
    roles: [teacherRole]
})

// Students can read only their own attendance records
export const attendanceReadStudentAcl = Acl({
    $id: Now.ID['attendance_read_student_acl'],
    active: true,
    admin_overrides: true,
    type: 'record',
    table: 'x_1603224_class_at_u_class_attendance',
    operation: 'read',
    roles: [studentRole],
    condition: 'u_student=javascript:gs.getUserID()'
})

// Teachers can update attendance records they created
export const attendanceUpdateAcl = Acl({
    $id: Now.ID['attendance_update_acl'],
    active: true,
    admin_overrides: true,
    type: 'record',
    table: 'x_1603224_class_at_u_class_attendance',
    operation: 'write',
    roles: [teacherRole],
    condition: 'u_marked_by=javascript:gs.getUserID()'
})

// Teachers can delete attendance records they created
export const attendanceDeleteAcl = Acl({
    $id: Now.ID['attendance_delete_acl'],
    active: true,
    admin_overrides: true,
    type: 'record',
    table: 'x_1603224_class_at_u_class_attendance',
    operation: 'delete',
    roles: [teacherRole],
    condition: 'u_marked_by=javascript:gs.getUserID()'
})