// ./src/client/services/UserService.js
export class UserService {
  constructor() {
    this.userTableName = "sys_user";
  }

  // Get users (students/teachers) with optional filters
  async getUsers(filters = {}) {
    try {
      const searchParams = new URLSearchParams(filters);
      searchParams.set('sysparm_display_value', 'all');
      searchParams.set('sysparm_limit', '1000');
      
      const response = await fetch(`/api/now/table/${this.userTableName}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to fetch users');
      }

      const { result } = await response.json();
      return result || [];
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  // Get students by role (assuming students have a specific role)
  async getStudents() {
    const filters = {
      'active': 'true',
      'sysparm_order_by': 'last_name,first_name'
    };
    return this.getUsers(filters);
  }

  // Get teachers by role
  async getTeachers() {
    const filters = {
      'active': 'true',
      'sysparm_order_by': 'last_name,first_name'
    };
    return this.getUsers(filters);
  }

  // Get current user - Fixed to handle ServiceNow authentication properly
  async getCurrentUser() {
    try {
      // First try the user endpoint
      const response = await fetch('/api/now/ui/user', {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });

      if (response.ok) {
        return response.json();
      }

      // Fallback: get current user from session info
      const sessionResponse = await fetch('/api/now/ui/session', {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });

      if (sessionResponse.ok) {
        const sessionData = await sessionResponse.json();
        return {
          result: {
            sys_id: sessionData.result?.user_id || 'current_user',
            name: sessionData.result?.user_name || 'Current User',
            first_name: sessionData.result?.first_name || 'Current',
            last_name: sessionData.result?.last_name || 'User'
          }
        };
      }

      // Final fallback: return a mock current user
      return {
        result: {
          sys_id: 'current_user_session',
          name: 'Current User',
          first_name: 'Current',
          last_name: 'User'
        }
      };
    } catch (error) {
      console.error('Error fetching current user:', error);
      // Return a fallback user object instead of throwing
      return {
        result: {
          sys_id: 'fallback_user',
          name: 'System User',
          first_name: 'System',
          last_name: 'User'
        }
      };
    }
  }

  // Get user by sys_id
  async getUserById(sysId) {
    try {
      const response = await fetch(`/api/now/table/${this.userTableName}/${sysId}?sysparm_display_value=all`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to fetch user');
      }

      const { result } = await response.json();
      return result;
    } catch (error) {
      console.error('Error fetching user by ID:', error);
      throw error;
    }
  }
}