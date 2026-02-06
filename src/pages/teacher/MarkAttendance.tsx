
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Users, 
  CheckSquare, 
  Calendar, 
  Search, 
  Save,
  Clock,
  UserCheck,
  UserX,
  AlertTriangle
} from 'lucide-react';

const MarkAttendance: React.FC = () => {
  const [selectedSection, setSelectedSection] = useState('10A');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const sections = ['10A', '10B', '9A', '9B', '11A', '11B'];

  const [students, setStudents] = useState([
    { id: 1, name: 'Alice Johnson', rollNo: '001', status: 'present' },
    { id: 2, name: 'Bob Smith', rollNo: '002', status: 'present' },
    { id: 3, name: 'Charlie Brown', rollNo: '003', status: 'absent' },
    { id: 4, name: 'Diana Prince', rollNo: '004', status: 'present' },
    { id: 5, name: 'Edward Norton', rollNo: '005', status: 'late' },
    { id: 6, name: 'Fiona Green', rollNo: '006', status: 'present' },
    { id: 7, name: 'George Wilson', rollNo: '007', status: 'present' },
    { id: 8, name: 'Hannah Davis', rollNo: '008', status: 'excused' },
    { id: 9, name: 'Ian Thompson', rollNo: '009', status: 'present' },
    { id: 10, name: 'Julia Roberts', rollNo: '010', status: 'present' }
  ]);

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNo.includes(searchTerm)
  );

  const updateAttendance = (studentId: number, status: string) => {
    setStudents(students.map(student =>
      student.id === studentId ? { ...student, status } : student
    ));
  };

  const markAllPresent = () => {
    setStudents(students.map(student => ({ ...student, status: 'present' })));
  };

  const handleSave = () => {
    // Save attendance logic would go here
    alert('Attendance saved successfully!');
  };

  const attendanceStats = {
    present: students.filter(s => s.status === 'present').length,
    absent: students.filter(s => s.status === 'absent').length,
    late: students.filter(s => s.status === 'late').length,
    excused: students.filter(s => s.status === 'excused').length
  };

  return (
    <DashboardLayout requiredRole="teacher">
      <div className="space-y-6">
        <div>
          <Link to="/teacher" className="text-sm text-muted-foreground hover:text-primary mb-2 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold mb-2">Mark Attendance</h1>
          <p className="text-muted-foreground">
            Record daily attendance for your classes
          </p>
        </div>

        {/* Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              Attendance Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Date</label>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Section</label>
                <select 
                  className="w-full p-2 border rounded-md"
                  value={selectedSection}
                  onChange={(e) => setSelectedSection(e.target.value)}
                >
                  {sections.map(section => (
                    <option key={section} value={section}>{section}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Search Student</label>
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Name or Roll No..."
                    className="pl-8"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Attendance Summary */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Present</p>
                  <p className="text-2xl font-bold text-green-600">{attendanceStats.present}</p>
                </div>
                <UserCheck className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Absent</p>
                  <p className="text-2xl font-bold text-red-600">{attendanceStats.absent}</p>
                </div>
                <UserX className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Late</p>
                  <p className="text-2xl font-bold text-yellow-600">{attendanceStats.late}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Excused</p>
                  <p className="text-2xl font-bold text-blue-600">{attendanceStats.excused}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Student List */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Students - Section {selectedSection}
                </CardTitle>
                <CardDescription>
                  Mark attendance for {new Date(selectedDate).toLocaleDateString()}
                </CardDescription>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" onClick={markAllPresent}>
                  <CheckSquare className="h-4 w-4 mr-2" />
                  Mark All Present
                </Button>
                <Button onClick={handleSave}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Attendance
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="grid grid-cols-12 gap-4 font-medium text-sm text-muted-foreground p-2 border-b">
                <div className="col-span-1">Roll No</div>
                <div className="col-span-4">Student Name</div>
                <div className="col-span-7">Attendance Status</div>
              </div>
              {filteredStudents.map(student => (
                <div key={student.id} className="grid grid-cols-12 gap-4 items-center p-3 border rounded-lg hover:bg-muted/50">
                  <div className="col-span-1">
                    <Badge variant="outline">{student.rollNo}</Badge>
                  </div>
                  <div className="col-span-4">
                    <span className="font-medium">{student.name}</span>
                  </div>
                  <div className="col-span-7">
                    <div className="flex space-x-2">
                      <Button
                        variant={student.status === 'present' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => updateAttendance(student.id, 'present')}
                        className="flex-1"
                      >
                        <UserCheck className="h-4 w-4 mr-1" />
                        Present
                      </Button>
                      <Button
                        variant={student.status === 'absent' ? 'destructive' : 'outline'}
                        size="sm"
                        onClick={() => updateAttendance(student.id, 'absent')}
                        className="flex-1"
                      >
                        <UserX className="h-4 w-4 mr-1" />
                        Absent
                      </Button>
                      <Button
                        variant={student.status === 'late' ? 'secondary' : 'outline'}
                        size="sm"
                        onClick={() => updateAttendance(student.id, 'late')}
                        className="flex-1"
                      >
                        <Clock className="h-4 w-4 mr-1" />
                        Late
                      </Button>
                      <Button
                        variant={student.status === 'excused' ? 'secondary' : 'outline'}
                        size="sm"
                        onClick={() => updateAttendance(student.id, 'excused')}
                        className="flex-1"
                      >
                        <AlertTriangle className="h-4 w-4 mr-1" />
                        Excused
                      </Button>
                    </div>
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

export default MarkAttendance;
