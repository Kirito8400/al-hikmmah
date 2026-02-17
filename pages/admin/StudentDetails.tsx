import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { DashboardLayout } from "../../components/DashboardLayout";
import { UserRole, Student } from "../../types";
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
} from "lucide-react";

export const StudentDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);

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

  // Filter related data (Mock data used for demo as related tables aren't in LS yet)
  const studentGrades = MOCK_GRADES;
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
            <Button variant="primary">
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
            </div>
          </div>

          {/* Guardian Info */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
            <h3 className="font-serif text-lg text-brand-900 mb-4 pb-2 border-b border-slate-50">
              Guardian Information
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide">
                  Name
                </p>
                <p className="text-brand-900 font-medium">
                  {student.guardianName || "N/A"}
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
              <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                Term: Spring 2024
              </span>
            </div>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50 text-slate-500 border-b border-slate-100">
                  <th className="px-6 py-3 font-medium">Subject</th>
                  <th className="px-6 py-3 font-medium">Score</th>
                  <th className="px-6 py-3 font-medium">Grade</th>
                  <th className="px-6 py-3 font-medium">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {studentGrades.map((grade, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4 font-medium text-brand-900">
                      {grade.subject}
                    </td>
                    <td className="px-6 py-4">{grade.score}%</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
                          grade.grade.startsWith("A")
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {grade.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500 text-xs italic">
                      {grade.remarks}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
    </DashboardLayout>
  );
};
