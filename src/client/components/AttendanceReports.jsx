// ./src/client/components/AttendanceReports.jsx
import React, { useState, useEffect } from 'react';
import './AttendanceReports.css';

export default function AttendanceReports({ attendanceService }) {
  const [reportType, setReportType] = useState('date');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState('');
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  const classes = [
    { value: '', label: 'All Classes', icon: '📊' },
    { value: 'class_6a', label: 'Class 6A', icon: '📚' },
    { value: 'class_6b', label: 'Class 6B', icon: '📚' },
    { value: 'class_7a', label: 'Class 7A', icon: '📖' },
    { value: 'class_7b', label: 'Class 7B', icon: '📖' },
    { value: 'class_8a', label: 'Class 8A', icon: '📝' },
    { value: 'class_8b', label: 'Class 8B', icon: '📝' },
    { value: 'class_9a', label: 'Class 9A', icon: '🎓' },
    { value: 'class_9b', label: 'Class 9B', icon: '🎓' },
    { value: 'class_10a', label: 'Class 10A', icon: '🏆' },
    { value: 'class_10b', label: 'Class 10B', icon: '🏆' }
  ];

  const loadAttendanceReport = async () => {
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      let filters = {};

      if (reportType === 'date') {
        filters['u_date>='] = startDate;
        filters['u_date<='] = endDate;
      }

      if (selectedClass) {
        filters['u_class'] = selectedClass;
      }

      filters['sysparm_order_by'] = `${sortOrder === 'desc' ? 'ORDERBYDESC' : 'ORDERBY'}${sortBy === 'date' ? 'u_date' : sortBy === 'class' ? 'u_class' : sortBy === 'student' ? 'u_student' : 'u_date'}`;

      const data = await attendanceService.getAttendance(filters);
      setAttendanceData(data);

      if (data.length === 0) {
        setMessage({ type: 'info', text: '📊 No attendance records found for the selected criteria.' });
      } else {
        setMessage({ type: 'success', text: `✅ Found ${data.length} attendance records.` });
      }
    } catch (error) {
      setMessage({ type: 'error', text: `❌ Failed to load report: ${error.message}` });
      setAttendanceData([]);
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    if (filteredData.length === 0) {
      setMessage({ type: 'error', text: '⚠️ No data to export. Please run a report first.' });
      return;
    }

    const headers = ['Date', 'Class', 'Subject', 'Student', 'Status', 'Marked By'];
    const csvContent = [
      headers.join(','),
      ...filteredData.map(record => {
        const date = typeof record.u_date === 'object' ? record.u_date.display_value : record.u_date;
        const className = typeof record.u_class === 'object' ? record.u_class.display_value : record.u_class;
        const subject = typeof record.u_subject === 'object' ? record.u_subject.display_value : record.u_subject;
        const student = typeof record.u_student === 'object' ? record.u_student.display_value : record.u_student;
        const status = typeof record.u_status === 'object' ? record.u_status.display_value : record.u_status;
        const markedBy = typeof record.u_marked_by === 'object' ? record.u_marked_by.display_value : record.u_marked_by;

        return [date, className, subject, student, status, markedBy].map(field => 
          `"${(field || '').toString().replace(/"/g, '""')}"`
        ).join(',');
      })
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance-report-${startDate}-to-${endDate}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    setMessage({ type: 'success', text: `📊 Exported ${filteredData.length} records to CSV successfully!` });
  };

  const getStatusBadge = (status) => {
    const statusValue = typeof status === 'object' ? status.display_value : status;
    const statusIcons = {
      present: '✅',
      absent: '❌',
      late: '⏰'
    };
    
    return (
      <span className={`status-badge ${statusValue?.toLowerCase() || ''}`}>
        <span className="status-icon">{statusIcons[statusValue?.toLowerCase()] || '❓'}</span>
        <span className="status-text">{statusValue || 'Unknown'}</span>
      </span>
    );
  };

  const getAttendanceSummary = () => {
    const summary = filteredData.reduce((acc, record) => {
      const status = typeof record.u_status === 'object' ? record.u_status.value : record.u_status;
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});

    return summary;
  };

  const getClassBreakdown = () => {
    const breakdown = {};
    filteredData.forEach(record => {
      const className = typeof record.u_class === 'object' ? record.u_class.display_value : record.u_class;
      const status = typeof record.u_status === 'object' ? record.u_status.value : record.u_status;
      
      if (!breakdown[className]) {
        breakdown[className] = { present: 0, absent: 0, late: 0, total: 0 };
      }
      
      breakdown[className][status]++;
      breakdown[className].total++;
    });
    
    return breakdown;
  };

  const filteredData = attendanceData.filter(record => {
    if (!searchTerm) return true;
    
    const searchLower = searchTerm.toLowerCase();
    const student = typeof record.u_student === 'object' ? record.u_student.display_value : record.u_student;
    const className = typeof record.u_class === 'object' ? record.u_class.display_value : record.u_class;
    const subject = typeof record.u_subject === 'object' ? record.u_subject.display_value : record.u_subject;
    
    return (
      student?.toLowerCase().includes(searchLower) ||
      className?.toLowerCase().includes(searchLower) ||
      subject?.toLowerCase().includes(searchLower)
    );
  });

  useEffect(() => {
    loadAttendanceReport();
  }, []);

  const summary = getAttendanceSummary();
  const classBreakdown = getClassBreakdown();

  return (
    <div className="attendance-reports">
      <div className="page-header">
        <div className="header-left">
          <h2>📊 Analytics & Reports</h2>
          <p>Comprehensive attendance insights and data analysis</p>
        </div>
        <div className="header-stats">
          <div className="quick-stat">
            <span className="stat-label">Total Records</span>
            <span className="stat-value">{filteredData.length}</span>
          </div>
          <div className="quick-stat">
            <span className="stat-label">Date Range</span>
            <span className="stat-value">{startDate === endDate ? startDate : `${startDate} - ${endDate}`}</span>
          </div>
        </div>
      </div>

      {message.text && (
        <div className={`message ${message.type}`}>
          <div className="message-content">
            {message.text}
          </div>
        </div>
      )}

      <div className="report-controls">
        <div className="controls-section">
          <div className="filters-grid">
            <div className="form-group">
              <label>
                <span className="label-icon">📋</span>
                Report Type
              </label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="form-control"
              >
                <option value="date">📅 By Date Range</option>
                <option value="class">🏫 By Class</option>
                <option value="summary">📊 Summary Report</option>
              </select>
            </div>

            <div className="form-group">
              <label>
                <span className="label-icon">🏫</span>
                Class Filter
              </label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="form-control"
              >
                {classes.map(cls => (
                  <option key={cls.value} value={cls.value}>
                    {cls.icon} {cls.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>
                <span className="label-icon">📅</span>
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>
                <span className="label-icon">📅</span>
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="form-control"
              />
            </div>
          </div>

          <div className="controls-actions">
            <div className="search-sort-controls">
              <div className="search-box">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search records..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
              
              <div className="sort-controls">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="date">Sort by Date</option>
                  <option value="class">Sort by Class</option>
                  <option value="student">Sort by Student</option>
                </select>
                
                <button
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  className="sort-order-btn"
                  title={`Sort ${sortOrder === 'asc' ? 'Descending' : 'Ascending'}`}
                >
                  {sortOrder === 'asc' ? '⬆️' : '⬇️'}
                </button>
              </div>
            </div>

            <div className="action-buttons">
              <button 
                onClick={loadAttendanceReport} 
                className="btn btn-primary" 
                disabled={loading}
              >
                <span className="btn-icon">🔄</span>
                {loading ? 'Loading...' : 'Generate Report'}
              </button>
              <button 
                onClick={exportToCSV} 
                className="btn btn-success" 
                disabled={filteredData.length === 0}
              >
                <span className="btn-icon">📊</span>
                Export CSV
              </button>
            </div>
          </div>
        </div>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Generating comprehensive report...</p>
        </div>
      )}

      {filteredData.length > 0 && !loading && (
        <>
          <div className="analytics-grid">
            <div className="summary-section">
              <h3>📈 Attendance Summary</h3>
              <div className="summary-cards">
                {Object.entries(summary).map(([status, count]) => (
                  <div key={status} className={`summary-card ${status}`}>
                    <div className="card-icon">
                      {status === 'present' ? '✅' : status === 'absent' ? '❌' : '⏰'}
                    </div>
                    <div className="card-content">
                      <div className="card-value">{count}</div>
                      <div className="card-label">{status.charAt(0).toUpperCase() + status.slice(1)}</div>
                      <div className="card-percentage">
                        {filteredData.length > 0 ? Math.round((count / filteredData.length) * 100) : 0}%
                      </div>
                    </div>
                  </div>
                ))}
                <div className="summary-card total">
                  <div className="card-icon">📊</div>
                  <div className="card-content">
                    <div className="card-value">{filteredData.length}</div>
                    <div className="card-label">Total Records</div>
                    <div className="card-percentage">100%</div>
                  </div>
                </div>
              </div>
            </div>

            {Object.keys(classBreakdown).length > 1 && (
              <div className="breakdown-section">
                <h3>🏫 Class Breakdown</h3>
                <div className="breakdown-cards">
                  {Object.entries(classBreakdown).map(([className, stats]) => (
                    <div key={className} className="breakdown-card">
                      <div className="breakdown-header">
                        <h4>{className}</h4>
                        <span className="breakdown-total">{stats.total} records</span>
                      </div>
                      <div className="breakdown-stats">
                        <div className="breakdown-stat present">
                          <span className="stat-icon">✅</span>
                          <span>{stats.present}</span>
                        </div>
                        <div className="breakdown-stat absent">
                          <span className="stat-icon">❌</span>
                          <span>{stats.absent}</span>
                        </div>
                        <div className="breakdown-stat late">
                          <span className="stat-icon">⏰</span>
                          <span>{stats.late}</span>
                        </div>
                      </div>
                      <div className="breakdown-progress">
                        <div className="progress-bar">
                          <div 
                            className="progress-fill present" 
                            style={{ width: `${stats.total > 0 ? (stats.present / stats.total) * 100 : 0}%` }}
                          ></div>
                          <div 
                            className="progress-fill absent" 
                            style={{ width: `${stats.total > 0 ? (stats.absent / stats.total) * 100 : 0}%` }}
                          ></div>
                          <div 
                            className="progress-fill late" 
                            style={{ width: `${stats.total > 0 ? (stats.late / stats.total) * 100 : 0}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="data-table-section">
            <div className="table-header">
              <h3>📋 Detailed Records</h3>
              <div className="table-info">
                Showing {filteredData.length} of {attendanceData.length} records
              </div>
            </div>
            
            <div className="table-container">
              <table className="premium-table">
                <thead>
                  <tr>
                    <th>📅 Date</th>
                    <th>🏫 Class</th>
                    <th>📚 Subject</th>
                    <th>👤 Student</th>
                    <th>📊 Status</th>
                    <th>👨‍🏫 Marked By</th>
                    <th>⏱️ Created</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((record, index) => {
                    const sysId = typeof record.sys_id === 'object' ? record.sys_id.value : record.sys_id;
                    const date = typeof record.u_date === 'object' ? record.u_date.display_value : record.u_date;
                    const className = typeof record.u_class === 'object' ? record.u_class.display_value : record.u_class;
                    const subject = typeof record.u_subject === 'object' ? record.u_subject.display_value : record.u_subject;
                    const student = typeof record.u_student === 'object' ? record.u_student.display_value : record.u_student;
                    const markedBy = typeof record.u_marked_by === 'object' ? record.u_marked_by.display_value : record.u_marked_by;
                    const created = typeof record.sys_created_on === 'object' ? record.sys_created_on.display_value : record.sys_created_on;

                    return (
                      <tr key={sysId || index} className="table-row">
                        <td className="date-cell">{date}</td>
                        <td className="class-cell">
                          <span className="class-badge">{className}</span>
                        </td>
                        <td className="subject-cell">{subject}</td>
                        <td className="student-cell">
                          <div className="student-info">
                            <div className="student-avatar">
                              {student?.charAt(0)?.toUpperCase() || '?'}
                            </div>
                            <span className="student-name">{student}</span>
                          </div>
                        </td>
                        <td className="status-cell">
                          {getStatusBadge(record.u_status)}
                        </td>
                        <td className="teacher-cell">{markedBy}</td>
                        <td className="created-cell">{created?.split(' ')[0]}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {attendanceData.length === 0 && !loading && (
        <div className="empty-state">
          <div className="empty-icon">📊</div>
          <h3>No Data Available</h3>
          <p>No attendance records found for the selected criteria. Try adjusting your filters or date range.</p>
          <button onClick={loadAttendanceReport} className="btn btn-primary">
            <span className="btn-icon">🔄</span>
            Refresh Data
          </button>
        </div>
      )}
    </div>
  );
}