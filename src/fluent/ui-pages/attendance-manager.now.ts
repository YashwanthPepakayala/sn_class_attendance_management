// ./src/fluent/ui-pages/attendance-manager.now.ts
import '@servicenow/sdk/global';
import { UiPage } from '@servicenow/sdk/core';
import attendancePage from '../../client/index.html';

export const attendance_manager_page = UiPage({
  $id: Now.ID['attendance-manager-page'], 
  endpoint: 'x_1603224_class_at_attendance_manager.do',
  description: 'Class Attendance Management UI Page with React',
  category: 'general',
  html: attendancePage,
  direct: true
})