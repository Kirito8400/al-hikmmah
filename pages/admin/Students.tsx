import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { DashboardLayout } from "../../components/DashboardLayout";
import { Modal } from "../../components/Modal";
import { UserRole, Student } from "../../types";
import { MOCK_STUDENTS } from "../../constants";
import { Button } from "../../components/Button";
import {
  Search,
  Filter,
  MoreVertical,
  Plus,
  Eye,
  Edit,
  Trash2,
  Ban,
  X,
  Upload,
  ChevronDown,
} from "lucide-react";

export const StudentList: React.FC = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSuspendModalOpen, setIsSuspendModalOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [suspendingStudent, setSuspendingStudent] = useState<Student | null>(
    null,
  );
  const [suspendReason, setSuspendReason] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Filter state
  const [filterGrade, setFilterGrade] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterFeeStatus, setFilterFeeStatus] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  // Form State
  const initialFormState = {
    firstName: "",
    lastName: "",
    dob: "",
    gender: "Male",
    program: "Hifz Program - Year 1",
    admissionDate: new Date().toISOString().split("T")[0],
    guardianName: "",
    relationship: "Father",
    phone: "",
    email: "",
    address: "",
    avatar: "",
  };
  const [formData, setFormData] = useState(initialFormState);
  const [photoPreview, setPhotoPreview] = useState<string>("");

  // Load students from LocalStorage or seed with Mock data
  useEffect(() => {
    const storedStudents = localStorage.getItem("app_students");
    if (storedStudents) {
      setStudents(JSON.parse(storedStudents));
    } else {
      // Seed with initial mock data if empty
      const initialData = MOCK_STUDENTS.slice(0, 3);
      setStudents(initialData);
      localStorage.setItem("app_students", JSON.stringify(initialData));
    }
  }, []);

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

  const handleAddStudent = () => {
    // Generate IDs
    const newId = (Math.floor(Math.random() * 10000) + 1).toString();
    const enrollmentId = `AH-${new Date().getFullYear()}-${newId.padStart(3, "0")}`;

    const newStudent: Student = {
      id: newId,
      enrollmentId: enrollmentId,
      name: `${formData.firstName} ${formData.lastName}`,
      grade: formData.program,
      attendance: 100,
      status: "Active",
      guardianName: formData.guardianName,
      feesPaid: false,
      email: formData.email,
      phone: formData.phone,
      dob: formData.dob,
      address: formData.address,
      joiningDate: formData.admissionDate,
      avatar: formData.avatar || undefined,
    };

    const updatedStudents = [newStudent, ...students];
    setStudents(updatedStudents);
    localStorage.setItem("app_students", JSON.stringify(updatedStudents));

    setIsAddModalOpen(false);
    setFormData(initialFormState);
    setPhotoPreview("");
  };

  const handleEditClick = (student: Student) => {
    setEditingStudent(student);
    const nameParts = student.name.split(" ");
    setFormData({
      firstName: nameParts[0] || "",
      lastName: nameParts.slice(1).join(" ") || "",
      dob: student.dob || "",
      gender: "Male", // We don't store gender currently, default to Male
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
    setActiveDropdown(null);
  };

  const handleUpdateStudent = () => {
    if (!editingStudent) return;

    const updatedStudent: Student = {
      ...editingStudent,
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

    const updatedStudents = students.map((s) =>
      s.id === editingStudent.id ? updatedStudent : s,
    );
    setStudents(updatedStudents);
    localStorage.setItem("app_students", JSON.stringify(updatedStudents));

    setIsEditModalOpen(false);
    setEditingStudent(null);
    setFormData(initialFormState);
    setPhotoPreview("");
  };

  const handleSuspendClick = (student: Student) => {
    setSuspendingStudent(student);
    setSuspendReason("");
    setIsSuspendModalOpen(true);
    setActiveDropdown(null);
  };

  const handleConfirmSuspend = () => {
    if (!suspendingStudent) return;

    const updatedStudent: Student = {
      ...suspendingStudent,
      status: "Suspended",
      suspendReason: suspendReason,
    };

    const updatedStudents = students.map((s) =>
      s.id === suspendingStudent.id ? updatedStudent : s,
    );
    setStudents(updatedStudents);
    localStorage.setItem("app_students", JSON.stringify(updatedStudents));

    setIsSuspendModalOpen(false);
    setSuspendingStudent(null);
    setSuspendReason("");
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (
      window.confirm("Are you sure you want to delete this student record?")
    ) {
      const updatedStudents = students.filter((s) => s.id !== id);
      setStudents(updatedStudents);
      localStorage.setItem("app_students", JSON.stringify(updatedStudents));
    }
  };

  // Apply filters and search
  let filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.enrollmentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = filterGrade === "All" || s.grade === filterGrade;
    const matchesStatus = filterStatus === "All" || s.status === filterStatus;
    const matchesFeeStatus =
      filterFeeStatus === "All" ||
      (filterFeeStatus === "Paid" && s.feesPaid) ||
      (filterFeeStatus === "Due" && !s.feesPaid);

    return matchesSearch && matchesGrade && matchesStatus && matchesFeeStatus;
  });

  // Reset to page 1 when filters/search change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterGrade, filterStatus, filterFeeStatus]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredStudents.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedStudents = filteredStudents.slice(startIndex, endIndex);

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  const clearFilters = () => {
    setFilterGrade("All");
    setFilterStatus("All");
    setFilterFeeStatus("All");
  };

  const hasActiveFilters =
    filterGrade !== "All" ||
    filterStatus !== "All" ||
    filterFeeStatus !== "All";

  // Get unique grades for filter dropdown
  const uniqueGrades = Array.from(new Set(students.map((s) => s.grade)));

  const toggleDropdown = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setActiveDropdown(null);
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <DashboardLayout role={UserRole.ADMIN}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="font-serif text-3xl text-brand-900 mb-2">
            Student Directory
          </h1>
          <p className="text-slate-500">
            Manage enrollment, status, and records.
          </p>
        </div>
        <Button variant="primary" onClick={() => setIsAddModalOpen(true)}>
          <Plus size={18} className="mr-2" /> Add New Student
        </Button>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden min-h-[400px]">
        {/* Filters */}
        <div className="p-4 border-b border-slate-100">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-96">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Search size={18} />
              </span>
              <input
                type="text"
                placeholder="Search by name or ID..."
                className="w-full py-2 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-md focus:ring-1 focus:ring-brand-900 focus:border-brand-900 outline-none text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-600"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter size={18} className="mr-2" />
                Filters{" "}
                {hasActiveFilters && (
                  <span className="ml-1 w-2 h-2 bg-brand-gold rounded-full"></span>
                )}
              </Button>
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-slate-600"
                  onClick={clearFilters}
                >
                  <X size={16} className="mr-1" /> Clear
                </Button>
              )}
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="mt-4 p-4 bg-slate-50 rounded-md border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-2">
                  Grade/Program
                </label>
                <select
                  value={filterGrade}
                  onChange={(e) => setFilterGrade(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-md focus:ring-1 focus:ring-brand-900 outline-none text-sm bg-white"
                >
                  <option value="All">All Grades</option>
                  {uniqueGrades.map((grade) => (
                    <option key={grade} value={grade}>
                      {grade}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-2">
                  Status
                </label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-md focus:ring-1 focus:ring-brand-900 outline-none text-sm bg-white"
                >
                  <option value="All">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-2">
                  Fee Status
                </label>
                <select
                  value={filterFeeStatus}
                  onChange={(e) => setFilterFeeStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-md focus:ring-1 focus:ring-brand-900 outline-none text-sm bg-white"
                >
                  <option value="All">All</option>
                  <option value="Paid">Paid</option>
                  <option value="Due">Due</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Student Name</th>
                <th className="px-6 py-4">Grade / Class</th>
                <th className="px-6 py-4">Attendance</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Fees</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedStudents.length > 0 ? (
                paginatedStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="hover:bg-slate-50/50 transition-colors group cursor-pointer"
                    onClick={() => navigate(`/admin/students/${student.id}`)}
                  >
                    <td className="px-6 py-4 font-mono text-slate-500">
                      {student.enrollmentId}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        {student.avatar ? (
                          <img
                            src={student.avatar}
                            alt={student.name}
                            className="w-10 h-10 rounded-full object-cover border-2 border-slate-200"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-serif font-bold text-sm">
                            {student.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                        )}
                        <div>
                          <div className="font-medium text-brand-900">
                            {student.name}
                          </div>
                          <div className="text-xs text-slate-400">
                            Guardian: {student.guardianName}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {student.grade}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${student.attendance > 90 ? "bg-green-500" : student.attendance > 75 ? "bg-yellow-500" : "bg-red-500"}`}
                            style={{ width: `${student.attendance}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-slate-500">
                          {student.attendance}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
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
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          student.feesPaid
                            ? "bg-blue-50 text-blue-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {student.feesPaid ? "Paid" : "Due"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right relative">
                      <button
                        onClick={(e) => toggleDropdown(student.id, e)}
                        className="text-slate-400 hover:text-brand-900 p-1 rounded transition-colors"
                      >
                        <MoreVertical size={16} />
                      </button>

                      {/* Dropdown Menu */}
                      {activeDropdown === student.id && (
                        <div className="absolute right-8 top-8 w-48 bg-white border border-slate-100 shadow-lg rounded-md z-20 overflow-hidden animate-fade-in">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/admin/students/${student.id}`);
                            }}
                            className="w-full text-left px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-brand-900 flex items-center transition-colors"
                          >
                            <Eye size={16} className="mr-2" /> View Profile
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditClick(student);
                            }}
                            className="w-full text-left px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-brand-900 flex items-center transition-colors"
                          >
                            <Edit size={16} className="mr-2" /> Edit Details
                          </button>
                          {student.status !== "Suspended" && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSuspendClick(student);
                              }}
                              className="w-full text-left px-4 py-3 text-yellow-600 hover:bg-yellow-50 flex items-center transition-colors"
                            >
                              <Ban size={16} className="mr-2" /> Suspend
                            </button>
                          )}
                          <button
                            onClick={(e) => handleDelete(student.id, e)}
                            className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 flex items-center transition-colors border-t border-slate-50"
                          >
                            <Trash2 size={16} className="mr-2" /> Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-slate-500"
                  >
                    No students found.{" "}
                    {hasActiveFilters
                      ? "Try adjusting your filters."
                      : "Add a new student to get started."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <span>
              Showing {filteredStudents.length > 0 ? startIndex + 1 : 0}-
              {Math.min(endIndex, filteredStudents.length)} of{" "}
              {filteredStudents.length} entries
            </span>
            <div className="flex items-center gap-2">
              <label className="text-xs">Show:</label>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="px-2 py-1 border border-slate-200 rounded text-sm bg-white focus:ring-1 focus:ring-brand-900 outline-none"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <span className="text-sm text-slate-600 px-3">
              Page {currentPage} of {totalPages || 1}
            </span>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleNextPage}
              disabled={currentPage >= totalPages || totalPages === 0}
            >
              Next
            </Button>
          </div>
        </div>
      </div>

      {/* Add Student Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setPhotoPreview("");
        }}
        title="Register New Student"
        size="lg"
      >
        <div className="space-y-6">
          {/* Section 0: Photo Upload */}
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

          {/* Section 1: Personal Info */}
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
                  placeholder="e.g. Yusuf"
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
                  placeholder="e.g. Ahmed"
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
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900 text-slate-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Gender
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900 text-slate-600 bg-white"
                >
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Enrollment */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
              Enrollment Details
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Program / Class
                </label>
                <select
                  name="program"
                  value={formData.program}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900 text-slate-600 bg-white"
                >
                  <option>Hifz Program - Year 1</option>
                  <option>Hifz Program - Year 2</option>
                  <option>Alimiyyah - Year 1</option>
                  <option>Islamic Studies (Part-time)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Admission Date
                </label>
                <input
                  type="date"
                  name="admissionDate"
                  value={formData.admissionDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900 text-slate-600"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Guardian */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
              Guardian Details
            </h4>
            <div className="grid grid-cols-1 gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    Relationship
                  </label>
                  <select
                    name="relationship"
                    value={formData.relationship}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900 text-slate-600 bg-white"
                  >
                    <option>Father</option>
                    <option>Mother</option>
                    <option>Uncle</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    placeholder="parent@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Residential Address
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
                setIsAddModalOpen(false);
                setPhotoPreview("");
              }}
            >
              Cancel
            </Button>
            <Button type="button" variant="primary" onClick={handleAddStudent}>
              Register Student
            </Button>
          </div>
        </div>
      </Modal>

      {/* Edit Student Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingStudent(null);
          setPhotoPreview("");
        }}
        title="Edit Student Details"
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
                setEditingStudent(null);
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

      {/* Suspend Student Modal */}
      <Modal
        isOpen={isSuspendModalOpen}
        onClose={() => {
          setIsSuspendModalOpen(false);
          setSuspendingStudent(null);
          setSuspendReason("");
        }}
        title="Suspend Student"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-slate-600">
            You are about to suspend{" "}
            <span className="font-medium text-brand-900">
              {suspendingStudent?.name}
            </span>
            . Please provide a reason for this action:
          </p>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Reason for Suspension <span className="text-red-500">*</span>
            </label>
            <textarea
              value={suspendReason}
              onChange={(e) => setSuspendReason(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900"
              placeholder="e.g., Extended leave, Behavioral issues, Financial reasons, etc."
              required
            ></textarea>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> The student's status will be changed to
              "Suspended" and can be reinstated by editing their profile and
              changing the status back to "Active".
            </p>
          </div>
          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setIsSuspendModalOpen(false);
                setSuspendingStudent(null);
                setSuspendReason("");
              }}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={handleConfirmSuspend}
              disabled={!suspendReason.trim()}
              className="bg-yellow-600 hover:bg-yellow-700"
            >
              Confirm Suspension
            </Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
};
