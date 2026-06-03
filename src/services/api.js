import { delay } from '../lib/utils';
import * as mockData from '../lib/mockData';

/**
 * Fake API Service — simulates real API calls with loading delays
 * When backend is ready, replace these with real Axios calls
 */
class ApiService {
  async get(endpoint, params = {}) {
    await delay(500);
    return this._resolve(endpoint, params);
  }

  _resolve(endpoint) {
    const routes = {
      '/auth/profile/student': mockData.studentProfile,
      '/auth/profile/academician': mockData.academicianProfile,
      '/auth/profile/admin': mockData.adminProfile,
      '/courses': mockData.courses,
      '/courses/available': mockData.availableCourses,
      '/schedule': mockData.weeklySchedule,
      '/grades': mockData.transcript,
      '/attendance': mockData.attendanceData,
      '/exams': mockData.exams,
      '/assignments': mockData.assignments,
      '/notifications': mockData.notifications,
      '/messages': mockData.messages,
      '/documents': mockData.documentRequests,
      '/faculties': mockData.faculties,
      '/departments': mockData.departments,
      '/academicians': mockData.academicians,
      '/calendar': mockData.academicCalendar,
      '/internship': mockData.internshipData,
      '/admin/stats': mockData.systemStats,
      '/admin/logs': mockData.auditLogs,
    };
    return routes[endpoint] || null;
  }
}

export const api = new ApiService();
export default api;
