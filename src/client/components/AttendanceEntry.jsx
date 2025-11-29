// ./src/client/components/AttendanceEntry.jsx
import React, { useState, useEffect } from 'react';
import './AttendanceEntry.css';

export default function AttendanceEntry({ attendanceService, userService }) {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [currentUser, setCurrentUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const classes = [
    { value: 'class_6a', label: 'Class 6A', icon: '📚', color: '#e3f2fd' },
    { value: 'class_6b', label: 'Class 6B', icon: '📚', color: '#e8f5e8' },
    { value: 'class_7a', label: 'Class 7A', icon: '📖', color: '#fff3e0' },
    { value: 'class_7b', label: 'Class 7B', icon: '📖', color: '#fce4ec' },
    { value: 'class_8a', label: 'Class 8A', icon: '📝', color: '#f3e5f5' },
    { value: 'class_8b', label: 'Class 8B', icon: '📝', color: '#e0f2f1' },
    { value: 'class_9a', label: 'Class 9A', icon: '🎓', color: '#e1f5fe' },
    { value: 'class_9b', label: 'Class 9B', icon: '🎓', color: '#f1f8e9' },
    { value: 'class_10a', label: 'Class 10A', icon: '🏆', color: '#fff8e1' },
    { value: 'class_10b', label: 'Class 10B', icon: '🏆', color: '#fafafa' }
  ];

  const subjects = [
    { value: 'mathematics', label: 'Mathematics', icon: '🔢', color: '#2196f3' },
    { value: 'english', label: 'English', icon: '📝', color: '#4caf50' },
    { value: 'science', label: 'Science', icon: '🔬', color: '#ff9800' },
    { value: 'history', label: 'History', icon: '🏛️', color: '#9c27b0' },
    { value: 'geography', label: 'Geography', icon: '🌍', color: '#009688' },
    { value: 'physics', label: 'Physics', icon: '⚡', color: '#3f51b5' },
    { value: 'chemistry', label: 'Chemistry', icon: '🧪', color: '#e91e63' },
    { value: 'biology', label: 'Biology', icon: '🌱', color: '#8bc34a' },
    { value: 'computer_science', label: 'Computer Science', icon: '💻', color: '#607d8b' },
    { value: 'physical_education', label: 'Physical Education', icon: '🏃', color: '#ff5722' }
  ];

  useEffect(() => {
    loadCurrentUser();
  }, []);

  useEffect(() => {
    if (selectedClass) {
      loadStudents();
      loadExistingAttendance();
    }
  }, [selectedClass, selectedSubject, selectedDate]);

  const loadCurrentUser = async () => {
    try {
      const user = await userService.getCurrentUser();
      setCurrentUser(user);
    } catch (error) {
      console.error('User service error:', error);
      // Don't show error message to user, just log it
      setCurrentUser({
        result: {
          sys_id: 'system_user',
          name: 'System User',
          first_name: 'System',
          last_name: 'User'
        }
      });
    }
  };

  const loadStudents = async () => {
    setLoading(true);
    try {
      const allStudents = await userService.getStudents();
      // Filter students to show only first 20 for demo
      setStudents(allStudents.slice(0, 20));
    } catch (error) {
      showMessage('error', '⚠️ Unable to load student list. Please refresh the page.');
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  const loadExistingAttendance = async () => {
    if (!selectedClass || !selectedSubject || !selectedDate) return;

    try {
      const existingRecords = await attendanceService.getAttendance({
        'u_class': selectedClass,
        'u_subject': selectedSubject,
        'u_date': selectedDate
      });

      const attendanceMap = {};
      existingRecords.forEach(record => {
        const studentId = typeof record.u_student === 'object' ? record.u_student.value : record.u_student;
        attendanceMap[studentId] = {
          status: typeof record.u_status === 'object' ? record.u_status.value : record.u_status,
          sysId: typeof record.sys_id === 'object' ? record.sys_id.value : record.sys_id
        };
      });

      setAttendance(attendanceMap);
    } catch (error) {
      console.error('Error loading existing attendance:', error);
    }
  };

  const handleAttendanceChange = (studentId, status) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        status: status
      }
    }));
  };

  const saveAttendance = async () => {
    if (!selectedClass || !selectedSubject || !selectedDate) {
      showMessage('error', '⚠️ Please select class, subject, and date before saving.');
      return;
    }

    if (!currentUser?.result?.sys_id) {
      showMessage('error', '⚠️ User session expired. Please refresh the page.');
      return;
    }

    setSaving(true);
    setMessage({ type: '', text: '' });

    try {
      const promises = [];
      let savedCount = 0;

      for (const studentId of Object.keys(attendance)) {
        const attendanceRecord = attendance[studentId];
        if (!attendanceRecord.status) continue;

        const data = {
          u_student: studentId,
          u_class: selectedClass,
          u_subject: selectedSubject,
          u_date: selectedDate,
          u_status: attendanceRecord.status,
          u_marked_by: currentUser.result.sys_id
        };

        if (attendanceRecord.sysId) {
          promises.push(attendanceService.updateAttendance(attendanceRecord.sysId, data));
        } else {
          promises.push(attendanceService.createAttendance(data));
        }
        savedCount++;
      }

      if (savedCount === 0) {
        showMessage('error', '⚠️ No attendance data to save. Please mark at least one student.');
        return;
      }

      await Promise.all(promises);
      showMessage('success', `✅ Successfully saved attendance for ${savedCount} students!`);
      
      await loadExistingAttendance();
    } catch (error) {
      showMessage('error', `❌ Failed to save attendance: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const markAllPresent = () => {
    const newAttendance = {};
    filteredStudents.forEach(student => {
      const studentId = typeof student.sys_id === 'object' ? student.sys_id.value : student.sys_id;
      newAttendance[studentId] = {
        ...attendance[studentId],
        status: 'present'
      };
    });
    setAttendance(newAttendance);
    showMessage('success', `✅ Marked ${filteredStudents.length} students as present!`);
  };

  const clearAll = () => {
    const newAttendance = {};
    filteredStudents.forEach(student => {
      const studentId = typeof student.sys_id === 'object' ? student.sys_id.value : student.sys_id;
      newAttendance[studentId] = {
        ...attendance[studentId],
        status: ''
      };
    });
    setAttendance(newAttendance);
    showMessage('success', '🔄 Cleared all attendance data!');
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 6000);
  };

  const getStudentName = (student) => {
    const firstName = typeof student.first_name === 'object' ? student.first_name.display_value : student.first_name;
    const lastName = typeof student.last_name === 'object' ? student.last_name.display_value : student.last_name;
    const userName = typeof student.user_name === 'object' ? student.user_name.display_value : student.user_name;
    
    if (firstName || lastName) {
      return `${firstName || ''} ${lastName || ''}`.trim();
    }
    return userName || 'Unknown Student';
  };

  const getAttendanceStats = () => {
    const stats = { present: 0, absent: 0, late: 0, unmarked: 0, total: filteredStudents.length };
    filteredStudents.forEach(student => {
      const studentId = typeof student.sys_id === 'object' ? student.sys_id.value : student.sys_id;
      const status = attendance[studentId]?.status;
      if (status) {
        stats[status]++;
      } else {
        stats.unmarked++;
      }
    });
    return stats;
  };

  const filteredStudents = students.filter(student => {
    const name = getStudentName(student).toLowerCase();
    const matchesSearch = name.includes(searchTerm.toLowerCase());
    
    if (filterStatus === 'all') return matchesSearch;
    
    const studentId = typeof student.sys_id === 'object' ? student.sys_id.value : student.sys_id;
    const status = attendance[studentId]?.status;
    
    if (filterStatus === 'unmarked') return matchesSearch && !status;
    return matchesSearch && status === filterStatus;
  });

  const stats = getAttendanceStats();
  const selectedClassData = classes.find(c => c.value === selectedClass);
  const selectedSubjectData = subjects.find(s => s.value === selectedSubject);

  return (
    <div className="attendance-entry">
      <div className="page-header">
        <div className="header-left">
          <h2>📋 Take Attendance</h2>
          <p>Mark student attendance efficiently and accurately</p>
        </div>
        <div className="header-right">
          {selectedClassData && selectedSubjectData && (
            <div className="session-info">
              <div className="session-badge">
                <span className="session-icon">{selectedClassData.icon}</span>
                <span>{selectedClassData.label}</span>
              </div>
              <div className="session-badge">
                <span className="session-icon">{selectedSubjectData.icon}</span>
                <span>{selectedSubjectData.label}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {message.text && (
        <div className={`message ${message.type}`}>
          <div className="message-content">
            {message.text}
          </div>
        </div>
      )}

      <div className="control-panel">
        <div className="selection-section">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="class-select">
                <span className="label-icon">🏫</span>
                Select Class
              </label>
              <select
                id="class-select"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="form-control premium-select"
              >
                <option value="">Choose a class...</option>
                {classes.map(cls => (
                  <option key={cls.value} value={cls.value}>
                    {cls.icon} {cls.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="subject-select">
                <span className="label-icon">📚</span>
                Select Subject
              </label>
              <select
                id="subject-select"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="form-control premium-select"
              >
                <option value="">Choose a subject...</option>
                {subjects.map(subject => (
                  <option key={subject.value} value={subject.value}>
                    {subject.icon} {subject.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="date-select">
                <span className="label-icon">📅</span>
                Select Date
              </label>
              <input
                id="date-select"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="form-control premium-input"
              />
            </div>
          </div>

          {selectedClass && selectedSubject && students.length > 0 && (
            <div className="action-section">
              <div className="bulk-actions">
                <button onClick={markAllPresent} className="btn btn-success">
                  <span className="btn-icon">✅</span>
                  Mark All Present
                </button>
                <button onClick={clearAll} className="btn btn-secondary">
                  <span className="btn-icon">🔄</span>
                  Clear All
                </button>
              </div>
              
              <div className="filter-controls">
                <div className="search-box">
                  <span className="search-icon">🔍</span>
                  <input
                    type="text"
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                  />
                </div>
                
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">All Students</option>
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                  <option value="late">Late</option>
                  <option value="unmarked">Unmarked</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading students...</p>
        </div>
      )}

      {selectedClass && selectedSubject && students.length > 0 && !loading && (
        <>
          <div className="stats-dashboard">
            <div className="stat-card present">
              <div className="stat-icon">✅</div>
              <div className="stat-info">
                <div className="stat-number">{stats.present}</div>
                <div className="stat-label">Present</div>
              </div>
            </div>
            <div className="stat-card absent">
              <div className="stat-icon">❌</div>
              <div className="stat-info">
                <div className="stat-number">{stats.absent}</div>
                <div className="stat-label">Absent</div>
              </div>
            </div>
            <div className="stat-card late">
              <div className="stat-icon">⏰</div>
              <div className="stat-info">
                <div className="stat-number">{stats.late}</div>
                <div className="stat-label">Late</div>
              </div>
            </div>
            <div className="stat-card unmarked">
              <div className="stat-icon">📝</div>
              <div className="stat-info">
                <div className="stat-number">{stats.unmarked}</div>
                <div className="stat-label">Unmarked</div>
              </div>
            </div>
            <div className="stat-card total">
              <div className="stat-icon">👥</div>
              <div className="stat-info">
                <div className="stat-number">{stats.total}</div>
                <div className="stat-label">Total</div>
              </div>
            </div>
          </div>

          <div className="student-section">
            <div className="section-header">
              <h3>
                <span className="section-icon">👥</span>
                Students ({filteredStudents.length})
              </h3>
              <div className="progress-indicator">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ 
                      width: `${stats.total > 0 ? ((stats.present + stats.absent + stats.late) / stats.total) * 100 : 0}%` 
                    }}
                  ></div>
                </div>
                <span className="progress-text">
                  {stats.total > 0 ? Math.round(((stats.present + stats.absent + stats.late) / stats.total) * 100) : 0}% Complete
                </span>
              </div>
            </div>

            <div className="students-grid">
              {filteredStudents.map((student) => {
                const studentId = typeof student.sys_id === 'object' ? student.sys_id.value : student.sys_id;
                const currentStatus = attendance[studentId]?.status || '';
                const studentName = getStudentName(student);
                
                return (
                  <div key={studentId} className={`student-card ${currentStatus}`}>
                    <div className="student-header">
                      <div className="student-avatar">
                        {studentName.charAt(0).toUpperCase()}
                      </div>
                      <div className="student-info">
                        <div className="student-name">{studentName}</div>
                        <div className="student-id">ID: {studentId.slice(-6)}</div>
                      </div>
                    </div>
                    
                    <div className="attendance-controls">
                      <button
                        className={`attendance-btn present ${currentStatus === 'present' ? 'active' : ''}`}
                        onClick={() => handleAttendanceChange(studentId, 'present')}
                      >
                        <span className="btn-icon">✅</span>
                        Present
                      </button>
                      <button
                        className={`attendance-btn absent ${currentStatus === 'absent' ? 'active' : ''}`}
                        onClick={() => handleAttendanceChange(studentId, 'absent')}
                      >
                        <span className="btn-icon">❌</span>
                        Absent
                      </button>
                      <button
                        className={`attendance-btn late ${currentStatus === 'late' ? 'active' : ''}`}
                        onClick={() => handleAttendanceChange(studentId, 'late')}
                      >
                        <span className="btn-icon">⏰</span>
                        Late
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="save-section">
              <button
                onClick={saveAttendance}
                disabled={saving || stats.present + stats.absent + stats.late === 0}
                className="save-btn"
              >
                <span className="btn-icon">💾</span>
                {saving ? 'Saving Attendance...' : 'Save Attendance'}
              </button>
            </div>
          </div>
        </>
      )}

      {selectedClass && selectedSubject && students.length === 0 && !loading && (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h3>No Students Found</h3>
          <p>No students are available for the selected class. Please contact your administrator.</p>
        </div>
      )}
    </div>
  );
}