// ./src/client/services/AttendanceService.js
export class AttendanceService {
  constructor() {
    this.tableName = "x_1603224_class_at_u_class_attendance";
  }

  // Get attendance records with optional filters
  async getAttendance(filters = {}) {
    try {
      const searchParams = new URLSearchParams(filters);
      searchParams.set('sysparm_display_value', 'all');
      searchParams.set('sysparm_limit', '1000');
      
      const response = await fetch(`/api/now/table/${this.tableName}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to fetch attendance records');
      }

      const { result } = await response.json();
      return result || [];
    } catch (error) {
      console.error('Error fetching attendance:', error);
      throw error;
    }
  }

  // Create a new attendance record
  async createAttendance(data) {
    try {
      const response = await fetch(`/api/now/table/${this.tableName}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to create attendance record');
      }

      return response.json();
    } catch (error) {
      console.error('Error creating attendance:', error);
      throw error;
    }
  }

  // Update an attendance record
  async updateAttendance(sysId, data) {
    try {
      const response = await fetch(`/api/now/table/${this.tableName}/${sysId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to update attendance record');
      }

      return response.json();
    } catch (error) {
      console.error('Error updating attendance:', error);
      throw error;
    }
  }

  // Delete an attendance record
  async deleteAttendance(sysId) {
    try {
      const response = await fetch(`/api/now/table/${this.tableName}/${sysId}`, {
        method: "DELETE",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to delete attendance record');
      }

      return response.ok;
    } catch (error) {
      console.error('Error deleting attendance:', error);
      throw error;
    }
  }

  // Get attendance by date range
  async getAttendanceByDateRange(startDate, endDate, additionalFilters = {}) {
    const filters = {
      ...additionalFilters,
      'u_date>=': startDate,
      'u_date<=': endDate,
      'sysparm_order_by': 'u_date,u_class,u_subject'
    };
    return this.getAttendance(filters);
  }

  // Get attendance for a specific student
  async getStudentAttendance(studentSysId, startDate = null, endDate = null) {
    const filters = {
      'u_student': studentSysId
    };
    
    if (startDate) filters['u_date>='] = startDate;
    if (endDate) filters['u_date<='] = endDate;
    
    return this.getAttendance(filters);
  }

  // Get attendance for a specific class
  async getClassAttendance(className, date = null) {
    const filters = {
      'u_class': className
    };
    
    if (date) filters['u_date'] = date;
    
    return this.getAttendance(filters);
  }

  // Bulk create attendance records
  async bulkCreateAttendance(attendanceRecords) {
    const promises = attendanceRecords.map(record => this.createAttendance(record));
    return Promise.all(promises);
  }
}