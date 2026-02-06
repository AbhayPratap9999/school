
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Users, CheckCircle, XCircle, Clock } from 'lucide-react';

const TeacherAttendance: React.FC = () => {
  const [attendanceRecords] = useState([
    {
      id: 1,
      class: 'Class 10A',
      subject: 'Mathematics',
      date: '2024-01-15',
      totalStudents: 30,
      present: 28,
      absent: 2,
      late: 0
    },
    {
      id: 2,
      class: 'Class 10B',
      subject: 'Mathematics',
      date: '2024-01-15',
      totalStudents: 32,
      present: 30,
      absent: 1,
      late: 1
    },
    {
      id: 3,
      class: 'Class 9A',
      subject: 'Mathematics',
      date: '2024-01-14',
      totalStudents: 29,
      present: 29,
      absent: 0,
      late: 0
    }
  ]);

  const getAttendancePercentage = (present: number, total: number) => {
    return Math.round((present / total) * 100);
  };

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <DashboardLayout requiredRole="teacher">
      <div className="space-y-6">
        <div>
          <Link to="/teacher" className="text-sm text-muted-foreground hover:text-primary mb-2 inline-block">
            ← Back to Dashboard
          </Link>
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold mb-2">Attendance Records</h1>
              <p className="text-muted-foreground">
                View and manage attendance for your classes
              </p>
            </div>
            <Button asChild>
              <Link to="/teacher/mark-attendance">
                <Users className="h-4 w-4 mr-2" />
                Mark Attendance
              </Link>
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Classes</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">
                Classes scheduled for today
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overall Attendance</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">94%</div>
              <p className="text-xs text-muted-foreground">
                Average across all classes
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">91</div>
              <p className="text-xs text-muted-foreground">
                Students across all classes
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Attendance Records */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Attendance Records</CardTitle>
            <CardDescription>
              View attendance records for your classes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {attendanceRecords.map((record) => (
                <div key={record.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4">
                      <div>
                        <h3 className="font-semibold">{record.class}</h3>
                        <p className="text-sm text-muted-foreground">{record.subject}</p>
                      </div>
                      <Badge variant="outline">{record.date}</Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="flex items-center gap-1 text-green-600">
                        <CheckCircle className="h-4 w-4" />
                        <span className="font-medium">{record.present}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Present</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="flex items-center gap-1 text-red-600">
                        <XCircle className="h-4 w-4" />
                        <span className="font-medium">{record.absent}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Absent</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="flex items-center gap-1 text-yellow-600">
                        <Clock className="h-4 w-4" />
                        <span className="font-medium">{record.late}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Late</p>
                    </div>
                    
                    <div className="text-center">
                      <div className={`text-lg font-bold ${getAttendanceColor(getAttendancePercentage(record.present, record.totalStudents))}`}>
                        {getAttendancePercentage(record.present, record.totalStudents)}%
                      </div>
                      <p className="text-xs text-muted-foreground">Attendance</p>
                    </div>
                    
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default TeacherAttendance;
