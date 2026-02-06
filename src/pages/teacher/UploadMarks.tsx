
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Upload, Save, Plus, Trash2 } from 'lucide-react';

const UploadMarks: React.FC = () => {
  const [testDetails, setTestDetails] = useState({
    title: '',
    type: '',
    subject: '',
    section: '',
    totalMarks: '',
    description: ''
  });

  const [students, setStudents] = useState([
    { id: 1, name: 'Alice Johnson', rollNo: '001', marks: '' },
    { id: 2, name: 'Bob Smith', rollNo: '002', marks: '' },
    { id: 3, name: 'Charlie Brown', rollNo: '003', marks: '' },
    { id: 4, name: 'Diana Prince', rollNo: '004', marks: '' },
    { id: 5, name: 'Edward Norton', rollNo: '005', marks: '' }
  ]);

  const sections = ['10A', '10B', '9A', '9B', '11A', '11B'];
  const subjects = ['Mathematics', 'Science', 'English', 'History', 'Geography'];
  const testTypes = ['Class Test', 'Unit Test', 'Mid Term', 'Final Exam', 'Quiz', 'Assignment'];

  const updateStudentMarks = (studentId: number, marks: string) => {
    setStudents(students.map(student =>
      student.id === studentId ? { ...student, marks } : student
    ));
  };

  const handleSave = () => {
    console.log('Test Details:', testDetails);
    console.log('Student Marks:', students);
    alert('Marks uploaded successfully!');
  };

  return (
    <DashboardLayout requiredRole="teacher">
      <div className="space-y-6">
        <div>
          <Link to="/teacher" className="text-sm text-muted-foreground hover:text-primary mb-2 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold mb-2">Upload Student Marks</h1>
          <p className="text-muted-foreground">
            Upload test results and marks for your students
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Test Details</CardTitle>
            <CardDescription>Enter the details about the test/assessment</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Test Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Chapter 5 Quiz"
                  value={testDetails.title}
                  onChange={(e) => setTestDetails({...testDetails, title: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Test Type</Label>
                <Select value={testDetails.type} onValueChange={(value) => setTestDetails({...testDetails, type: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select test type" />
                  </SelectTrigger>
                  <SelectContent>
                    {testTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Select value={testDetails.subject} onValueChange={(value) => setTestDetails({...testDetails, subject: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map(subject => (
                      <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="section">Section</Label>
                <Select value={testDetails.section} onValueChange={(value) => setTestDetails({...testDetails, section: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select section" />
                  </SelectTrigger>
                  <SelectContent>
                    {sections.map(section => (
                      <SelectItem key={section} value={section}>{section}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="totalMarks">Total Marks</Label>
                <Input
                  id="totalMarks"
                  type="number"
                  placeholder="100"
                  value={testDetails.totalMarks}
                  onChange={(e) => setTestDetails({...testDetails, totalMarks: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Additional notes about the test..."
                value={testDetails.description}
                onChange={(e) => setTestDetails({...testDetails, description: e.target.value})}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Student Marks</CardTitle>
                <CardDescription>Enter marks for each student</CardDescription>
              </div>
              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save All Marks
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="grid grid-cols-4 gap-4 font-medium text-sm text-muted-foreground p-2 border-b">
                <div>Roll No</div>
                <div className="col-span-2">Student Name</div>
                <div>Marks Obtained</div>
              </div>
              {students.map(student => (
                <div key={student.id} className="grid grid-cols-4 gap-4 items-center p-3 border rounded-lg">
                  <div>
                    <Badge variant="outline">{student.rollNo}</Badge>
                  </div>
                  <div className="col-span-2">
                    <span className="font-medium">{student.name}</span>
                  </div>
                  <div>
                    <Input
                      type="number"
                      placeholder="0"
                      max={testDetails.totalMarks}
                      value={student.marks}
                      onChange={(e) => updateStudentMarks(student.id, e.target.value)}
                      className="w-20"
                    />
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

export default UploadMarks;
