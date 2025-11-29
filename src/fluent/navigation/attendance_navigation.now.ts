import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'

// Create application category
export const attendanceCategory = Record({
    $id: Now.ID['attendance_category'],
    table: 'sys_app_category',
    data: {
        name: 'attendance_management',
        style: 'border-color: #28a745; background-color: #d4edda;'
    }
})

// Create main application menu
export const attendanceApplicationMenu = ApplicationMenu({
    $id: Now.ID['attendance_app_menu'],
    title: 'Class Attendance',
    hint: 'Class Attendance Management System',
    description: 'Manage student attendance across different classes and subjects',
    category: attendanceCategory,
    roles: ['x_1603224_class_at.teacher'],
    active: true,
    order: 100
})

// Attendance Manager UI Page module
export const attendanceManagerModule = Record({
    $id: Now.ID['attendance_manager_module'],
    table: 'sys_app_module',
    data: {
        title: 'Attendance Manager',
        application: attendanceApplicationMenu.$id,
        link_type: 'DIRECT',
        query: 'x_1603224_class_at_attendance_manager.do',
        hint: 'Take attendance and view reports',
        description: 'Main interface for taking attendance and viewing reports',
        active: true,
        order: 100
    }
})

// Attendance Records List module
export const attendanceRecordsModule = Record({
    $id: Now.ID['attendance_records_module'],
    table: 'sys_app_module',
    data: {
        title: 'Attendance Records',
        application: attendanceApplicationMenu.$id,
        link_type: 'LIST',
        name: 'x_1603224_class_at_u_class_attendance',
        hint: 'View all attendance records',
        description: 'List view of all attendance records',
        active: true,
        order: 200
    }
})

// Reports separator
export const reportsSeparator = Record({
    $id: Now.ID['reports_separator'],
    table: 'sys_app_module',
    data: {
        title: 'Reports',
        application: attendanceApplicationMenu.$id,
        link_type: 'SEPARATOR',
        active: true,
        order: 300
    }
})

// Daily Attendance Report
export const dailyAttendanceModule = Record({
    $id: Now.ID['daily_attendance_module'],
    table: 'sys_app_module',
    data: {
        title: 'Daily Attendance',
        application: attendanceApplicationMenu.$id,
        link_type: 'LIST',
        name: 'x_1603224_class_at_u_class_attendance',
        filter: 'u_date=javascript:gs.dateGenerate(gs.nowDateTime(),"start")',
        hint: 'View today\'s attendance records',
        description: 'View attendance records for today',
        active: true,
        order: 310
    }
})

// Weekly Attendance Report
export const weeklyAttendanceModule = Record({
    $id: Now.ID['weekly_attendance_module'],
    table: 'sys_app_module',
    data: {
        title: 'Weekly Attendance',
        application: attendanceApplicationMenu.$id,
        link_type: 'LIST',
        name: 'x_1603224_class_at_u_class_attendance',
        filter: 'u_date>=javascript:gs.dateGenerate(gs.nowDateTime(),"week","start")^u_date<=javascript:gs.dateGenerate(gs.nowDateTime(),"week","end")',
        hint: 'View this week\'s attendance records',
        description: 'View attendance records for this week',
        active: true,
        order: 320
    }
})