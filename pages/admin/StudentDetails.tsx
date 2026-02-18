import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { DashboardLayout } from "../../components/DashboardLayout";
import { Modal } from "../../components/Modal";
import {
  UserRole,
  Student,
  GradeRecord,
  AttendanceRecord,
  CourseEnrollment,
  ActivityEvent,
} from "../../types";
import { MOCK_STUDENTS, MOCK_GRADES, MOCK_FINANCE } from "../../constants";
import { Button } from "../../components/Button";
import {
  ArrowLeft,
  Edit,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Download,
  FileText,
  DollarSign,
  Clock,
  Upload,
  X,
  Plus,
  BookOpen,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";

export const StudentDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string>("");

  // Form State
  const initialFormState = {
    firstName: "",
    lastName: "",
    dob: "",
    gender: "Male",
    program: "",
    admissionDate: "",
    guardianName: "",
    relationship: "Father",
    phone: "",
    email: "",
    address: "",
    avatar: "",
  };
  const [formData, setFormData] = useState(initialFormState);

  // New Feature States
  const [grades, setGrades] = useState<GradeRecord[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<
    AttendanceRecord[]
  >([]);
  const [courseEnrollments, setCourseEnrollments] = useState<
    CourseEnrollment[]
  >([]);
  const [activities, setActivities] = useState<ActivityEvent[]>([]);

  // Modal States
  const [isAddGradeModalOpen, setIsAddGradeModalOpen] = useState(false);
  const [isAddAttendanceModalOpen, setIsAddAttendanceModalOpen] =
    useState(false);
  const [isEnrollCourseModalOpen, setIsEnrollCourseModalOpen] = useState(false);

  // Tab States
  const [attendanceTab, setAttendanceTab] = useState<
    "overview" | "calendar" | "history"
  >("overview");
  const [activityFilter, setActivityFilter] = useState<string>("all");

  // Grade Form State
  const [gradeFormData, setGradeFormData] = useState({
    subject: "",
    score: "",
    grade: "A",
    remarks: "",
    term: "Spring 2024",
  });

  // Attendance Form State
  const [attendanceFormData, setAttendanceFormData] = useState({
    date: "",
    status: "Present",
    reason: "",
  });

  // Course Enrollment Form State
  const [enrollmentFormData, setEnrollmentFormData] = useState({
    courseId: "",
    courseName: "",
    instructor: "",
    schedule: "",
  });

  useEffect(() => {
    // Try to get from local storage first
    const storedStudents = localStorage.getItem("app_students");
    if (storedStudents) {
      const allStudents: Student[] = JSON.parse(storedStudents);
      const found = allStudents.find((s) => s.id === id);
      if (found) {
        setStudent(found);
        return;
      }
    }

    // Fallback to constants if not found in LS (or LS is empty)
    const foundMock = MOCK_STUDENTS.find((s) => s.id === id);
    if (foundMock) {
      setStudent(foundMock);
    }
  }, [id]);

  // Load student-specific data (grades, attendance, courses, activities)
  useEffect(() => {
    if (!id) return;

    // Load grades
    const storedGrades = localStorage.getItem(`student_grades_${id}`);
    if (storedGrades) {
      setGrades(JSON.parse(storedGrades));
    }

    // Load attendance records
    const storedAttendance = localStorage.getItem(`student_attendance_${id}`);
    if (storedAttendance) {
      setAttendanceRecords(JSON.parse(storedAttendance));
    }

    // Load course enrollments
    const storedCourses = localStorage.getItem(`student_courses_${id}`);
    if (storedCourses) {
      setCourseEnrollments(JSON.parse(storedCourses));
    }

    // Load activities
    const storedActivities = localStorage.getItem(`student_activities_${id}`);
    if (storedActivities) {
      setActivities(JSON.parse(storedActivities));
    }
  }, [id]);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert("Photo size must be less than 2MB");
        return;
      }

      // Validate file type
      if (!file.type.startsWith("image/")) {
        alert("Please upload an image file");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData((prev) => ({ ...prev, avatar: base64String }));
        setPhotoPreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditClick = () => {
    if (!student) return;

    const nameParts = student.name.split(" ");
    setFormData({
      firstName: nameParts[0] || "",
      lastName: nameParts.slice(1).join(" ") || "",
      dob: student.dob || "",
      gender: "Male",
      program: student.grade,
      admissionDate: student.joiningDate || "",
      guardianName: student.guardianName,
      relationship: "Father",
      phone: student.phone || "",
      email: student.email || "",
      address: student.address || "",
      avatar: student.avatar || "",
    });
    setPhotoPreview(student.avatar || "");
    setIsEditModalOpen(true);
  };

  const handleUpdateStudent = () => {
    if (!student) return;

    const updatedStudent: Student = {
      ...student,
      name: `${formData.firstName} ${formData.lastName}`,
      grade: formData.program,
      guardianName: formData.guardianName,
      email: formData.email,
      phone: formData.phone,
      dob: formData.dob,
      address: formData.address,
      joiningDate: formData.admissionDate,
      avatar: formData.avatar || undefined,
    };

    // Update in LocalStorage
    const storedStudents = localStorage.getItem("app_students");
    if (storedStudents) {
      const allStudents: Student[] = JSON.parse(storedStudents);
      const updatedStudents = allStudents.map((s) =>
        s.id === student.id ? updatedStudent : s,
      );
      localStorage.setItem("app_students", JSON.stringify(updatedStudents));
    }

    // Update local state to reflect changes immediately
    setStudent(updatedStudent);
    setIsEditModalOpen(false);
    setFormData(initialFormState);
    setPhotoPreview("");
  };

  // Helper function to log activity
  const logActivity = (
    type: ActivityEvent["type"],
    title: string,
    description: string,
    metadata?: Record<string, any>,
  ) => {
    if (!id) return;

    const newActivity: ActivityEvent = {
      id: `activity_${Date.now()}`,
      studentId: id,
      type,
      title,
      description,
      timestamp: new Date().toISOString(),
      metadata,
    };

    const updatedActivities = [newActivity, ...activities];
    setActivities(updatedActivities);
    localStorage.setItem(
      `student_activities_${id}`,
      JSON.stringify(updatedActivities),
    );
  };

  // Grade Handlers
  const handleAddGrade = () => {
    if (!id || !gradeFormData.subject || !gradeFormData.score) {
      alert("Please fill in all required fields");
      return;
    }

    const score = parseInt(gradeFormData.score);
    if (score < 0 || score > 100) {
      alert("Score must be between 0 and 100");
      return;
    }

    const newGrade: GradeRecord = {
      id: `grade_${Date.now()}`,
      subject: gradeFormData.subject,
      score,
      grade: gradeFormData.grade as GradeRecord["grade"],
      remarks: gradeFormData.remarks,
      term: gradeFormData.term,
      date: new Date().toISOString().split("T")[0],
    };

    const updatedGrades = [...grades, newGrade];
    setGrades(updatedGrades);
    localStorage.setItem(`student_grades_${id}`, JSON.stringify(updatedGrades));

    // Log activity
    logActivity(
      "grade",
      "Grade Posted",
      `${gradeFormData.subject}: ${gradeFormData.grade} (${score}%)`,
      { subject: gradeFormData.subject, grade: gradeFormData.grade },
    );

    // Reset form and close modal
    setGradeFormData({
      subject: "",
      score: "",
      grade: "A",
      remarks: "",
      term: "Spring 2024",
    });
    setIsAddGradeModalOpen(false);
  };

  // Attendance Handlers
  const handleAddAttendance = () => {
    if (!id || !attendanceFormData.date) {
      alert("Please select a date");
      return;
    }

    const newAttendance: AttendanceRecord = {
      id: `attendance_${Date.now()}`,
      studentId: id,
      date: attendanceFormData.date,
      status: attendanceFormData.status as AttendanceRecord["status"],
      reason: attendanceFormData.reason || undefined,
      markedBy: "Admin", // In real app, this would be the current user's name
    };

    const updatedAttendance = [...attendanceRecords, newAttendance].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
    setAttendanceRecords(updatedAttendance);
    localStorage.setItem(
      `student_attendance_${id}`,
      JSON.stringify(updatedAttendance),
    );

    // Log activity
    logActivity(
      "attendance",
      "Attendance Marked",
      `Marked as ${attendanceFormData.status} on ${attendanceFormData.date}`,
      { status: attendanceFormData.status, date: attendanceFormData.date },
    );

    // Reset form and close modal
    setAttendanceFormData({ date: "", status: "Present", reason: "" });
    setIsAddAttendanceModalOpen(false);
  };

  // Course Enrollment Handlers
  const handleEnrollCourse = () => {
    if (
      !id ||
      !enrollmentFormData.courseName ||
      !enrollmentFormData.instructor
    ) {
      alert("Please fill in all required fields");
      return;
    }

    const newEnrollment: CourseEnrollment = {
      id: `enrollment_${Date.now()}`,
      studentId: id,
      courseId: enrollmentFormData.courseId || `course_${Date.now()}`,
      courseName: enrollmentFormData.courseName,
      instructor: enrollmentFormData.instructor,
      schedule: enrollmentFormData.schedule,
      status: "Active",
      enrolledDate: new Date().toISOString().split("T")[0],
    };

    const updatedEnrollments = [...courseEnrollments, newEnrollment];
    setCourseEnrollments(updatedEnrollments);
    localStorage.setItem(
      `student_courses_${id}`,
      JSON.stringify(updatedEnrollments),
    );

    // Log activity
    logActivity(
      "course",
      "Course Enrolled",
      `Enrolled in ${enrollmentFormData.courseName}`,
      {
        courseName: enrollmentFormData.courseName,
        instructor: enrollmentFormData.instructor,
      },
    );

    // Reset form and close modal
    setEnrollmentFormData({
      courseId: "",
      courseName: "",
      instructor: "",
      schedule: "",
    });
    setIsEnrollCourseModalOpen(false);
  };

  const handleDropCourse = (enrollmentId: string) => {
    if (!id || !confirm("Are you sure you want to drop this course?")) return;

    const enrollment = courseEnrollments.find((e) => e.id === enrollmentId);
    if (!enrollment) return;

    const updatedEnrollments = courseEnrollments.map((e) =>
      e.id === enrollmentId ? { ...e, status: "Dropped" as const } : e,
    );
    setCourseEnrollments(updatedEnrollments);
    localStorage.setItem(
      `student_courses_${id}`,
      JSON.stringify(updatedEnrollments),
    );

    // Log activity
    logActivity(
      "course",
      "Course Dropped",
      `Dropped ${enrollment.courseName}`,
      { courseName: enrollment.courseName },
    );
  };

  if (!student) {
    return (
      <DashboardLayout role={UserRole.ADMIN}>
        <div className="text-center py-20">
          <h2 className="text-2xl font-serif text-brand-900">
            Student not found
          </h2>
          <p className="text-slate-500 mt-2">
            The requested student ID does not exist in our records.
          </p>
          <Link
            to="/admin/students"
            className="text-brand-gold hover:underline mt-4 block"
          >
            Return to Directory
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  // Filter related data
  const studentInvoices = MOCK_FINANCE.filter(
    (f) => f.student === student.name,
  );

  return (
    <DashboardLayout role={UserRole.ADMIN}>
      {/* Header */}
      <div className="mb-8">
        <Link
          to="/admin/students"
          className="inline-flex items-center text-slate-500 hover:text-brand-900 mb-4 transition-colors"
        >
          <ArrowLeft size={16} className="mr-2" /> Back to Directory
        </Link>
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-start gap-6">
            {student.avatar ? (
              <img
                src={student.avatar}
                alt={student.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-slate-200 shadow-md"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-brand-900 text-white flex items-center justify-center text-3xl font-serif font-bold shadow-md">
                {student.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
            )}
            <div>
              <h1 className="font-serif text-3xl text-brand-900 mb-1">
                {student.name}
              </h1>
              <div className="flex items-center gap-3 text-sm text-slate-500 mb-3">
                <span className="font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                  ID: {student.enrollmentId}
                </span>
                <span>•</span>
                <span>{student.grade}</span>
              </div>
              <div className="flex gap-2">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    student.status === "Active"
                      ? "bg-green-50 text-green-700"
                      : student.status === "Suspended"
                        ? "bg-red-50 text-red-700"
                        : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {student.status}
                </span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    student.feesPaid
                      ? "bg-blue-50 text-blue-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {student.feesPaid ? "Fees Paid" : "Fees Due"}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Download size={18} className="mr-2" /> Report Card
            </Button>
            <Button variant="primary" onClick={handleEditClick}>
              <Edit size={18} className="mr-2" /> Edit Profile
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Personal Info */}
        <div className="space-y-8">
          {/* Contact Details */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
            <h3 className="font-serif text-lg text-brand-900 mb-4 pb-2 border-b border-slate-50">
              Personal Details
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail size={18} className="text-slate-400 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">
                    Email
                  </p>
                  <p className="text-brand-900 text-sm break-all">
                    {student.email || "N/A"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-slate-400 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">
                    Phone
                  </p>
                  <p className="text-brand-900 text-sm">
                    {student.phone || "N/A"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-slate-400 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">
                    Address
                  </p>
                  <p className="text-brand-900 text-sm">
                    {student.address || "N/A"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar size={18} className="text-slate-400 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">
                    Date of Birth
                  </p>
                  <p className="text-brand-900 text-sm">
                    {student.dob || "N/A"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Guardian Info */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
            <h3 className="font-serif text-lg text-brand-900 mb-4 pb-2 border-b border-slate-50">
              Guardian Information
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                  Name
                </p>
                <p className="text-brand-900 text-sm font-medium">
                  {student.guardianName}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide">
                  Relationship
                </p>
                <p className="text-brand-900">Parent/Guardian</p>
              </div>
              <div className="pt-2">
                <Button variant="outline" size="sm" fullWidth>
                  Contact Guardian
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Tabs & Data */}
        <div className="lg:col-span-2 space-y-8">
          {/* Academic Performance */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-serif text-lg text-brand-900">
                Academic Performance
              </h3>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsAddGradeModalOpen(true)}
              >
                <Plus size={16} className="mr-1" /> Add Grade
              </Button>
            </div>
            {grades.length > 0 ? (
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-b border-slate-100">
                    <th className="px-6 py-3 font-medium">Subject</th>
                    <th className="px-6 py-3 font-medium">Score</th>
                    <th className="px-6 py-3 font-medium">Grade</th>
                    <th className="px-6 py-3 font-medium">Term</th>
                    <th className="px-6 py-3 font-medium">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {grades.map((grade) => (
                    <tr key={grade.id}>
                      <td className="px-6 py-4 font-medium text-brand-900">
                        {grade.subject}
                      </td>
                      <td className="px-6 py-4">{grade.score}%</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
                            grade.grade.startsWith("A")
                              ? "bg-green-100 text-green-800"
                              : grade.grade.startsWith("B")
                                ? "bg-blue-100 text-blue-800"
                                : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {grade.grade}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600 text-xs">
                        {grade.term}
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-xs italic">
                        {grade.remarks || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-12 text-center text-slate-400">
                <BookOpen size={48} className="mx-auto mb-3 opacity-20" />
                <p className="text-sm">No grades recorded yet</p>
                <p className="text-xs mt-1">
                  Click "Add Grade" to start tracking academic performance
                </p>
              </div>
            )}
          </div>

          {/* Attendance & Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
              <h3 className="font-serif text-lg text-brand-900 mb-4">
                Attendance Stats
              </h3>
              <div className="flex items-center justify-center py-4">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#f1f5f9"
                      strokeWidth="8"
                      fill="transparent"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#0F172A"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray="351"
                      strokeDashoffset={351 - (351 * student.attendance) / 100}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-brand-900">
                      {student.attendance}%
                    </span>
                    <span className="text-xs text-slate-500">Present</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-2 px-4">
                <div className="text-center">
                  <div className="font-bold text-slate-900">180</div>
                  <div>Total Days</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-slate-900">0</div>
                  <div>Absent</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-slate-900">0</div>
                  <div>Late</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
              <h3 className="font-serif text-lg text-brand-900 mb-4">
                Financial Status
              </h3>
              {studentInvoices.length > 0 ? (
                <div className="space-y-4">
                  {studentInvoices.map((inv) => (
                    <div
                      key={inv.id}
                      className="flex items-center justify-between p-3 border border-slate-100 rounded bg-slate-50"
                    >
                      <div>
                        <p className="text-sm font-medium text-brand-900">
                          {inv.type}
                        </p>
                        <p className="text-xs text-slate-500">{inv.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-brand-900">
                          ${inv.amount}
                        </p>
                        <span
                          className={`text-xs font-medium ${inv.status === "Paid" ? "text-green-600" : "text-red-600"}`}
                        >
                          {inv.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-40 flex flex-col items-center justify-center text-slate-400">
                  <DollarSign size={32} className="mb-2 opacity-20" />
                  <p className="text-sm">No recent invoices found</p>
                </div>
              )}
              <div className="mt-4 pt-4 border-t border-slate-100">
                <Button variant="outline" size="sm" fullWidth>
                  Generate New Invoice
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Student Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setPhotoPreview("");
        }}
        title="Edit Student Profile"
        size="lg"
      >
        <div className="space-y-6">
          {/* Photo Upload */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
              Student Photo (Optional)
            </h4>
            <div className="flex items-center space-x-6">
              <div className="flex-shrink-0">
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Student preview"
                    className="w-24 h-24 rounded-full object-cover border-2 border-slate-200"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center border-2 border-dashed border-slate-300">
                    <Upload size={32} className="text-slate-400" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <label className="block">
                  <span className="sr-only">Choose photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="block w-full text-sm text-slate-500
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-md file:border-0
                      file:text-sm file:font-medium
                      file:bg-brand-50 file:text-brand-900
                      hover:file:bg-brand-100 file:cursor-pointer cursor-pointer"
                  />
                </label>
                <p className="mt-2 text-xs text-slate-500">
                  JPG, PNG or GIF. Max size 2MB.
                </p>
                {photoPreview && (
                  <button
                    type="button"
                    onClick={() => {
                      setPhotoPreview("");
                      setFormData((prev) => ({ ...prev, avatar: "" }));
                    }}
                    className="mt-2 text-xs text-red-600 hover:text-red-700 flex items-center"
                  >
                    <X size={14} className="mr-1" /> Remove photo
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Student Information */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
              Student Information
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Date of Birth
                </label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Program Enrolled
                </label>
                <select
                  name="program"
                  value={formData.program}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900"
                >
                  <option>Hifz Program - Year 1</option>
                  <option>Hifz Program - Year 2</option>
                  <option>Hifz Program - Year 3</option>
                  <option>Quranic Studies - Year 1</option>
                  <option>Islamic Studies - Beginner</option>
                  <option>Arabic Language - Level 1</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900"
                  placeholder="student@alhikmah.edu"
                />
              </div>
            </div>
          </div>

          {/* Guardian Information */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
              Guardian Information
            </h4>
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Guardian Name
                </label>
                <input
                  type="text"
                  name="guardianName"
                  value={formData.guardianName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Address
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900"
                ></textarea>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-6 border-t border-slate-100">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setIsEditModalOpen(false);
                setPhotoPreview("");
              }}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={handleUpdateStudent}
            >
              Update Student
            </Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
};
