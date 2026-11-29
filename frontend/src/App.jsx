import { useState, useEffect } from "react";
import "./App.css";
const API_URL = "http://localhost:5000/api";

function App() {
  // ================= AUTH STATES =================
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [loggedIn, setLoggedIn] = useState(() => {
  return !!localStorage.getItem("token");
});

const [user, setUser] = useState(() => {
  const savedUser = localStorage.getItem("user");

  return savedUser ? JSON.parse(savedUser) : null;
});

  // ================= PROJECT STATES =================
  const [showSubmitIdea, setShowSubmitIdea] = useState(false);

  const [projectTitle, setProjectTitle] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [projectTechnology, setProjectTechnology] = useState("");

  const [projectMessage, setProjectMessage] = useState("");
  const [projectLoading, setProjectLoading] = useState(false);

  // ================= MY PROJECTS STATES =================
  const [showProjects, setShowProjects] = useState(false);
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [projectsMessage, setProjectsMessage] = useState("");

  // ================= PROJECT FILE SUBMISSION STATES =================
const [selectedProject, setSelectedProject] = useState(null);
const [selectedFile, setSelectedFile] = useState(null);
// Faculty Dashboard States
const [mentorRequests, setMentorRequests] = useState([]);
const [mentorRequestsMessage, setMentorRequestsMessage] = useState("");
const [mentorRequestsLoading, setMentorRequestsLoading] = useState(false);
const [assignedProjects, setAssignedProjects] = useState([]);
const [assignedProjectsMessage, setAssignedProjectsMessage] = useState("");
const [assignedProjectsLoading, setAssignedProjectsLoading] = useState(false);
const [facultyProgress, setFacultyProgress] = useState([]);
const [facultyProgressMessage, setFacultyProgressMessage] = useState("");
const [facultyProgressLoading, setFacultyProgressLoading] = useState(false);
const [facultySubmissions, setFacultySubmissions] = useState([]);
const [facultySubmissionsMessage, setFacultySubmissionsMessage] = useState("");
const [facultySubmissionsLoading, setFacultySubmissionsLoading] = useState(false);
const [uploadLoading, setUploadLoading] = useState(false);
const [uploadMessage, setUploadMessage] = useState("");

const [submissions, setSubmissions] = useState([]);
const [submissionsLoading, setSubmissionsLoading] = useState(false);
const [submissionsMessage, setSubmissionsMessage] = useState("");
  // ================= TEAM STATES =================
  const [showTeam, setShowTeam] = useState(false);

  const [teamProjectId, setTeamProjectId] = useState("");
  const [teamName, setTeamName] = useState("");
  const [teamMessage, setTeamMessage] = useState("");
  const [teamLoading, setTeamLoading] = useState(false);

  const [team, setTeam] = useState(null);
  const [teamMembers, setTeamMembers] = useState([]);
  const [registeredStudents, setRegisteredStudents] = useState([]);
const [selectedStudentId, setSelectedStudentId] = useState("");
const [studentsLoading, setStudentsLoading] = useState(false);
const [addingMember, setAddingMember] = useState(false);
  const [teamMembersLoading, setTeamMembersLoading] = useState(false);
  const [newMemberStudentId, setNewMemberStudentId] = useState("");
const [memberAdding, setMemberAdding] = useState(false);
// ================= MENTOR STATES =================
const [showMentors, setShowMentors] = useState(false);
const [facultyMembers, setFacultyMembers] = useState([]);
const [facultyLoading, setFacultyLoading] = useState(false);

const [mentorProjectId, setMentorProjectId] = useState("");
const [mentorFacultyId, setMentorFacultyId] = useState("");
const [mentorMessage, setMentorMessage] = useState("");
const [mentorRequestLoading, setMentorRequestLoading] = useState(false);

  // ================= PROJECT PROGRESS STATES =================
  const [showProgress, setShowProgress] = useState(false);

  const [progressProjectId, setProgressProjectId] = useState("");
  const [progressList, setProgressList] = useState([]);

  const [progressMilestone, setProgressMilestone] = useState("");
  const [progressDescription, setProgressDescription] = useState("");

  const [progressLoading, setProgressLoading] = useState(false);
  const [progressSaving, setProgressSaving] = useState(false);
  const [progressMessage, setProgressMessage] = useState("");

  useEffect(() => {
  const verifySession = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoggedIn(false);
      setUser(null);
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/protected`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Session expired");
      }

    } catch (error) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      setLoggedIn(false);
      setUser(null);
    }
  };

  verifySession();
}, []);
  // ================= LOGIN =================
  const handleLogin = async (e) => {
   console.log("Email state:", email);
console.log(
  "Email visible in input:",
  e.currentTarget.elements.email.value
);
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed");
        setLoading(false);
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setUser(data.user);
      setLoggedIn(true);

      setEmail("");
      setPassword("");
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to EduScale server.");
    }

    setLoading(false);
  };

  // ================= REGISTER =================
  const handleRegister = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Registration failed");
        setLoading(false);
        return;
      }

      setMessage("Registration successful! Please login.");

      setName("");
      setEmail("");
      setPassword("");
      setRole("student");

      setTimeout(() => {
        setIsLogin(true);
        setMessage("");
      }, 1500);
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to EduScale server.");
    }

    setLoading(false);
  };

  // ================= SUBMIT PROJECT IDEA =================
  const handleSubmitIdea = async (e) => {
    e.preventDefault();

    setProjectMessage("");
    setProjectLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/projects/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: projectTitle,
          description: projectDescription,
          technology: projectTechnology,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setProjectMessage(
          data.message || "Project submission failed"
        );

        setProjectLoading(false);
        return;
      }

      setProjectMessage(
        `Idea submitted successfully! Project ID: ${data.projectId}`
      );

      setProjectTitle("");
      setProjectDescription("");
      setProjectTechnology("");
    } catch (error) {
      console.error(error);

      setProjectMessage(
        "Unable to connect to EduScale server."
      );
    }

    setProjectLoading(false);
  };

  // ================= GET MY PROJECTS =================
  const handleGetMyProjects = async (openProjects = true) => {
    setProjectsLoading(true);
    setProjectsMessage("");

    if (openProjects) {
      setShowProjects(true);
      setShowSubmitIdea(false);
      setShowTeam(false);
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/projects/my-projects`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setProjectsMessage(
          data.message || "Failed to fetch projects"
        );

        setProjectsLoading(false);
        return;
      }

      setProjects(data.projects || []);
    } catch (error) {
      console.error("Get projects error:", error);

      setProjectsMessage(
        "Unable to connect to EduScale server."
      );
    }

    setProjectsLoading(false);
  };

// ================= GET REGISTERED STUDENTS =================
const handleGetRegisteredStudents = async () => {
    setStudentsLoading(true);

    try {
        const token = localStorage.getItem("token");

        const response = await fetch(
            `${API_URL}/projects/students`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            setTeamMessage(
                data.message || "Unable to fetch students."
            );
            return;
        }

        setRegisteredStudents(data.students || []);

    } catch (error) {
        console.error("Students fetch error:", error);
        setTeamMessage("Unable to connect to the server.");
    } finally {
        setStudentsLoading(false);
    }
};


  // ================= OPEN FACULTY MENTORS =================
  const handleOpenMentors = async () => {
    setShowMentors(true);
    setShowProjects(false);
    setShowSubmitIdea(false);
    setShowTeam(false);

    setMentorProjectId("");
    setMentorFacultyId("");
    setMentorMessage("");
    setFacultyMembers([]);

    // Load student's projects
    await handleGetMyProjects(false);

    // Load faculty members
    setFacultyLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/projects/faculty`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMentorMessage(
          data.message || "Failed to load faculty members."
        );
      } else {
        setFacultyMembers(data.faculty || []);
      }
    } catch (error) {
      console.error("Faculty loading error:", error);
      setMentorMessage("Unable to connect to EduScale server.");
    }

    setFacultyLoading(false);
  };

  // ================= SEND MENTOR REQUEST =================
  const handleRequestMentor = async (e) => {
    e.preventDefault();

    if (!mentorProjectId || !mentorFacultyId) {
      setMentorMessage("Please select a project and faculty member.");
      return;
    }

    setMentorRequestLoading(true);
    setMentorMessage("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/projects/mentors/request`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            project_id: mentorProjectId,
            faculty_id: mentorFacultyId,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMentorMessage(
          data.message || "Unable to send mentor request."
        );
      } else {
        setMentorMessage(
          data.message || "Mentor request sent successfully!"
        );

        setMentorFacultyId("");
      }
    } catch (error) {
      console.error("Mentor request error:", error);
      setMentorMessage("Unable to connect to EduScale server.");
    }

    setMentorRequestLoading(false);
  };

// ================= GET FACULTY MENTOR REQUESTS =================

const handleGetMentorRequests = async () => {
  setMentorRequestsLoading(true);
  setMentorRequestsMessage("");

  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `${API_URL}/projects/mentors/requests`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setMentorRequestsMessage(
        data.message || "Unable to fetch mentor requests."
      );
      return;
    }

    setMentorRequests(data.requests || []);

    if (!data.requests || data.requests.length === 0) {
      setMentorRequestsMessage("No mentor requests received yet.");
    }

  } catch (error) {
    console.error("Mentor requests error:", error);
    setMentorRequestsMessage(
      "Unable to connect to EduScale server."
    );
  } finally {
    setMentorRequestsLoading(false);
  }
};

const handleGetAssignedProjects = async () => {
    setAssignedProjectsLoading(true);
    setAssignedProjectsMessage("");

    try {
        const token = localStorage.getItem("token");

        const response = await fetch(
            `${API_URL}/projects/faculty/assigned-projects`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            setAssignedProjectsMessage(
                data.message || "Unable to fetch assigned projects."
            );
            return;
        }

        setAssignedProjects(data.projects || []);

        if (!data.projects || data.projects.length === 0) {
            setAssignedProjectsMessage(
                "No accepted projects assigned to you yet."
            );
        }
    } catch (error) {
        console.error("Assigned projects error:", error);

        setAssignedProjectsMessage(
            "Unable to connect to EduScale server."
        );
    } finally {
        setAssignedProjectsLoading(false);
    }
};


const handleGetFacultyProgress = async () => {
    setFacultyProgressLoading(true);
    setFacultyProgressMessage("");

    try {
        const token = localStorage.getItem("token");

        const response = await fetch(
            `${API_URL}/projects/faculty/project-progress`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            setFacultyProgressMessage(
                data.message || "Unable to fetch project progress."
            );
            return;
        }

        setFacultyProgress(data.progress || []);

        if (!data.progress || data.progress.length === 0) {
            setFacultyProgressMessage(
                "No milestones have been added to your assigned projects yet."
            );
        }

    } catch (error) {
        console.error("Faculty progress error:", error);

        setFacultyProgressMessage(
            "Unable to connect to EduScale server."
        );
    } finally {
        setFacultyProgressLoading(false);
    }
};

const handleGetFacultySubmissions = async () => {
    setFacultySubmissionsLoading(true);
    setFacultySubmissionsMessage("");

    try {
        const token = localStorage.getItem("token");

        const response = await fetch(
            `${API_URL}/projects/faculty/submissions`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            setFacultySubmissionsMessage(
                data.message || "Unable to fetch student submissions."
            );
            return;
        }

        setFacultySubmissions(data.submissions || []);

        if (!data.submissions || data.submissions.length === 0) {
            setFacultySubmissionsMessage(
                "No files have been uploaded to your assigned projects yet."
            );
        }

    } catch (error) {
        console.error("Faculty submissions error:", error);

        setFacultySubmissionsMessage(
            "Unable to connect to EduScale server."
        );
    } finally {
        setFacultySubmissionsLoading(false);
    }
};

// ================= UPDATE MENTOR REQUEST STATUS =================

const handleUpdateMentorRequest = async (requestId, status) => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `${API_URL}/projects/mentors/request/${requestId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setMentorRequestsMessage(
        data.message || "Unable to update mentor request."
      );
      return;
    }

    setMentorRequestsMessage(data.message || "Request updated successfully!");

    // Refresh mentor requests
    await handleGetMentorRequests();

  } catch (error) {
    console.error("Update mentor request error:", error);
    setMentorRequestsMessage("Unable to connect to EduScale server.");
  }
};

  // ================= LOAD PROJECT PROGRESS =================
  const handleLoadProgress = async (projectId) => {
    if (!projectId) {
      setProgressList([]);
      return;
    }

    setProgressLoading(true);
    setProgressMessage("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/projects/progress/${projectId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setProgressMessage(data.message || "Unable to load progress.");
        setProgressList([]);
        return;
      }

      setProgressList(data.progress || []);
    } catch (error) {
      console.error("Load progress error:", error);
      setProgressMessage("Unable to connect to EduScale server.");
    } finally {
      setProgressLoading(false);
    }
  };


  // ================= OPEN PROJECT PROGRESS =================
  const handleOpenProgress = async () => {
    setShowProgress(true);
    setShowProjects(false);
    setShowSubmitIdea(false);
    setShowTeam(false);
    setShowMentors(false);

    setProgressProjectId("");
    setProgressList([]);
    setProgressMessage("");

    await handleGetMyProjects(false);
  };


  // ================= ADD PROJECT MILESTONE =================
  const handleAddMilestone = async (e) => {
    e.preventDefault();

    if (!progressProjectId || !progressMilestone.trim()) {
      setProgressMessage("Please select a project and enter a milestone.");
      return;
    }

    setProgressSaving(true);
    setProgressMessage("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/projects/progress`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          project_id: progressProjectId,
          milestone: progressMilestone,
          description: progressDescription,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setProgressMessage(data.message || "Unable to add milestone.");
        return;
      }

      setProgressMessage(data.message || "Milestone added successfully!");
      setProgressMilestone("");
      setProgressDescription("");

      await handleLoadProgress(progressProjectId);
    } catch (error) {
      console.error("Add milestone error:", error);
      setProgressMessage("Unable to connect to EduScale server.");
    } finally {
      setProgressSaving(false);
    }
  };


  // ================= UPDATE MILESTONE STATUS =================
  const handleUpdateProgress = async (milestoneId, status) => {
    setProgressMessage("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/projects/progress/${milestoneId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setProgressMessage(data.message || "Unable to update milestone.");
        return;
      }

      await handleLoadProgress(progressProjectId);
    } catch (error) {
      console.error("Update progress error:", error);
      setProgressMessage("Unable to connect to EduScale server.");
    }
  };

    // ================= SELECT PROJECT FOR FILE SUBMISSION =================
  const handleSelectProject = async (project) => {
    setSelectedProject(project);

    setSelectedFile(null);
    setUploadMessage("");
    setSubmissions([]);
    setSubmissionsMessage("");

    await handleGetSubmissions(project.id);
  };

  // ================= GET PROJECT SUBMISSIONS =================
  const handleGetSubmissions = async (projectId) => {
    if (!projectId) {
      return;
    }

    setSubmissionsLoading(true);
    setSubmissionsMessage("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/projects/submissions/${projectId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setSubmissionsMessage(
          data.message || "Failed to fetch submitted files"
        );

        setSubmissionsLoading(false);
        return;
      }

      setSubmissions(data.submissions || []);
    } catch (error) {
      console.error("Get submissions error:", error);

      setSubmissionsMessage(
        "Unable to connect to EduScale server."
      );
    }

    setSubmissionsLoading(false);
  };

  // ================= UPLOAD PROJECT FILE =================
  const handleUploadProjectFile = async (e) => {
    e.preventDefault();

    if (!selectedProject) {
      setUploadMessage("Please select a project first.");
      return;
    }

    if (!selectedFile) {
      setUploadMessage("Please select a file.");
      return;
    }

    setUploadLoading(true);
    setUploadMessage("");

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("file", selectedFile);
      formData.append("project_id", selectedProject.id);

      const response = await fetch(
        `${API_URL}/projects/upload`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setUploadMessage(
          data.message || "File upload failed."
        );

        setUploadLoading(false);
        return;
      }

      setUploadMessage(
        data.message || "File uploaded successfully!"
      );

      setSelectedFile(null);

      await handleGetSubmissions(selectedProject.id);
    } catch (error) {
      console.error("Upload file error:", error);

      setUploadMessage(
        "Unable to connect to EduScale server."
      );
    }

    setUploadLoading(false);
  };


    

  // ================= VIEW PROJECT FILE =================
  const handleViewProjectFile = async (fileUrl) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please log in again to view this file.");
      return;
    }

    const filename = fileUrl.split("/").pop();

    const fileWindow = window.open("", "_blank");

    if (!fileWindow) {
      alert("Please allow pop-ups to view project files.");
      return;
    }

    fileWindow.document.write("Loading file...");

    try {
      const response = await fetch(
        `${API_URL}/projects/files/${encodeURIComponent(filename)}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        fileWindow.close();
        alert("Unable to open this file. Please check your access.");
        return;
      }

      const blob = await response.blob();
      const fileObjectUrl = URL.createObjectURL(blob);

      fileWindow.location.href = fileObjectUrl;
    } catch (error) {
      console.error("View file error:", error);
      fileWindow.close();
      alert("Unable to connect to EduScale server.");
    }
  };

  

// ================= GET PROJECT TEAM =================
const handleGetProjectTeam = async (projectId) => {
    if (!projectId) return;

    setTeamMembersLoading(true);
    setTeamMessage("");
    setTeam(null);
    setTeamMembers([]);

    try {
        const token = localStorage.getItem("token");

        // Fetch project team
        const response = await fetch(
            `${API_URL}/projects/teams/project/${projectId}`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            setTeamMessage(data.message || "Failed to fetch team.");
            return;
        }

        setTeam(data.team);

        // No team exists
        if (!data.team) {
            setTeamMembers([]);
            return;
        }

        // Fetch team members
        const membersResponse = await fetch(
            `${API_URL}/projects/teams/${data.team.id}/members`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const membersData = await membersResponse.json();

        if (!membersResponse.ok) {
            setTeamMessage(
                membersData.message || "Failed to fetch team members."
            );
            return;
        }

        setTeamMembers(membersData.members || []);

    } catch (error) {
        console.error("Get team error:", error);
        setTeamMessage("Unable to connect to EduScale server.");
    } finally {
        setTeamMembersLoading(false);
    }
};


  // ================= CREATE TEAM =================
  const handleCreateTeam = async (e) => {
    e.preventDefault();

    setTeamMessage("");

    if (!teamProjectId || !teamName.trim()) {
      setTeamMessage(
        "Please select a project and enter a team name."
      );
      return;
    }

    setTeamLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/projects/teams`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            project_id: Number(teamProjectId),
            team_name: teamName.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setTeamMessage(
          data.message || "Failed to create team."
        );

        setTeamLoading(false);
        return;
      }

      setTeamMessage(
        `Team created successfully! Team ID: ${data.teamId}`
      );

      setTeamName("");

      // Load the newly created team
      await handleGetProjectTeam(teamProjectId);
    } catch (error) {
      console.error("Create team error:", error);

      setTeamMessage(
        "Unable to connect to EduScale server."
      );
    }

    setTeamLoading(false);
  };

    // ================= ADD TEAM MEMBER =================
  const handleAddTeamMember = async (e) => {
    e.preventDefault();

    setTeamMessage("");

    if (!team || !newMemberStudentId) {
      setTeamMessage("Please enter a valid Student ID.");
      return;
    }

    setMemberAdding(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/projects/teams/members`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            team_id: Number(team.id),
            student_id: Number(newMemberStudentId),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setTeamMessage(
          data.message || "Failed to add team member."
        );
        return;
      }

      setNewMemberStudentId("");

      await handleGetProjectTeam(teamProjectId);

      setTeamMessage(
        data.message || "Team member added successfully!"
      );

    } catch (error) {
      console.error("Add team member error:", error);

      setTeamMessage(
        "Unable to connect to EduScale server."
      );
    } finally {
      setMemberAdding(false);
    }
  };
  // ================= LOGOUT =================
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setLoggedIn(false);

    setEmail("");
    setPassword("");
    setMessage("");

    setShowSubmitIdea(false);
    setShowProjects(false);
    setShowTeam(false);

    setProjects([]);

    setTeamProjectId("");
    setTeamName("");
    setTeamMessage("");
    setTeam(null);
    setTeamMembers([]);
  };

  // ================= DASHBOARD =================
  if (loggedIn && user) {

  // ================= FACULTY DASHBOARD =================
  if (user.role === "faculty") {
    return (
      <div className="dashboard-page">

        <nav className="dashboard-navbar">
          <div className="dashboard-brand">
            <div className="brand-icon">E</div>
            <h2>EduScale</h2>
          </div>

          <div className="user-area">
            <div>
              <strong>{user.name}</strong>
              <small>Faculty</small>
            </div>

            <button
              className="logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </nav>

        <main className="dashboard-content">

          <div className="welcome-box">
            <p>FACULTY PORTAL</p>
            <h1>Hello, {user.name} 👋</h1>
            <span>
              Manage student mentor requests and guide innovation projects.
            </span>
          </div>

          <div className="idea-form-box">
            <h2>Mentor Requests</h2>

            <button
              className="auth-button"
              onClick={handleGetMentorRequests}
              disabled={mentorRequestsLoading}
            >
              {mentorRequestsLoading
                ? "Loading..."
                : "View Mentor Requests"}
            </button>

            {mentorRequestsMessage && (
              <p className="login-message">
                {mentorRequestsMessage}
              </p>
            )}

            {mentorRequests.map((request) => (
              <div className="project-card" key={request.id}>
                <h3>{request.project_title}</h3>

                <p>
                  <strong>Student:</strong> {request.student_name}
                </p>

                <p>
                  <strong>Email:</strong> {request.student_email}
                </p>

                <p>
                  <strong>Description:</strong> {request.project_description}
                </p>

                <p>
                  <strong>Status:</strong> {request.status}
                </p>

                {request.status === "Pending" && (
                  <div className="idea-buttons">
                    <button
                      className="auth-button"
                      onClick={() =>
                        handleUpdateMentorRequest(request.id, "Accepted")
                      }
                    >
                      Accept
                    </button>

                    <button
                      className="cancel-button"
                      onClick={() =>
                        handleUpdateMentorRequest(request.id, "Rejected")
                      }
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
                        ))}
          </div>

          {/* MY ASSIGNED PROJECTS */}
          <div className="idea-form-box">
            <h2>My Assigned Projects</h2>

            <button
              className="auth-button"
              onClick={handleGetAssignedProjects}
              disabled={assignedProjectsLoading}
            >
              {assignedProjectsLoading
                ? "Loading..."
                : "View Assigned Projects"}
            </button>

            {assignedProjectsMessage && (
              <p className="login-message">
                {assignedProjectsMessage}
              </p>
            )}

            {assignedProjects.map((project) => (
              <div className="project-card" key={project.id}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p><strong>Student:</strong> {project.student_name}</p>
                <p><strong>Email:</strong> {project.student_email}</p>
                <p><strong>Project Status:</strong> {project.status}</p>
                <p><strong>Mentor Status:</strong> {project.mentor_status}</p>
              </div>
            ))}
                    </div>

          
{/* FACULTY PROJECT PROGRESS */}
<div className="idea-form-box">
    <h2>Student Project Progress</h2>

    <p>
        Monitor milestones submitted by students working on your assigned projects.
    </p>

    <button
        className="auth-button"
        onClick={handleGetFacultyProgress}
        disabled={facultyProgressLoading}
    >
        {facultyProgressLoading
            ? "Loading..."
            : "View Student Progress"}
    </button>

    {facultyProgressMessage && (
        <p className="login-message">
            {facultyProgressMessage}
        </p>
    )}

    {facultyProgress.map((item) => (
        <div className="project-card" key={item.id}>
            <h3>{item.milestone}</h3>

            <p>
                <strong>Project:</strong> {item.project_title}
            </p>

            <p>
                <strong>Student:</strong> {item.student_name}
            </p>

            <p>
                <strong>Email:</strong> {item.student_email}
            </p>

            <p>
                <strong>Description:</strong>{" "}
                {item.description || "No description provided"}
            </p>

            <p>
                <strong>Status:</strong> {item.status || "Pending"}
            </p>

            <p>
                <strong>Last Updated:</strong>{" "}
                {item.updated_at
                    ? new Date(item.updated_at).toLocaleString()
                    : "Not available"}
            </p>
        </div>
    ))}
</div>
         
{/* FACULTY STUDENT SUBMISSIONS */}
<div className="idea-form-box">
    <h2>Student Project Submissions</h2>

    <p>
        View documents, reports, presentations and other files
        uploaded by students working on your assigned projects.
    </p>

    <button
        className="auth-button"
        onClick={handleGetFacultySubmissions}
        disabled={facultySubmissionsLoading}
    >
        {facultySubmissionsLoading
            ? "Loading..."
            : "View Submitted Files"}
    </button>

    {facultySubmissionsMessage && (
        <p className="login-message">
            {facultySubmissionsMessage}
        </p>
    )}

    {facultySubmissions.map((item) => {
        const filename = item.file_url.split("/").pop();

        return (
            <div className="project-card" key={item.id}>
                <h3>{filename}</h3>

                <p>
                    <strong>Project:</strong> {item.project_title}
                </p>

                <p>
                    <strong>Student:</strong> {item.student_name}
                </p>

                <p>
                    <strong>Email:</strong> {item.student_email}
                </p>

                <p>
                    <strong>Uploaded:</strong>{" "}
                    {item.submitted_at
                        ? new Date(item.submitted_at).toLocaleString()
                        : "Not available"}
                </p>

                
<button
    className="auth-button"
    onClick={async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/projects/files/${encodeURIComponent(filename)}`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!response.ok) {
                alert("Unable to open file. Please try again.");
                return;
            }

            const blob = await response.blob();
            const fileURL = window.URL.createObjectURL(blob);

            window.open(fileURL, "_blank");

            setTimeout(() => {
                window.URL.revokeObjectURL(fileURL);
            }, 60000);

        } catch (error) {
            console.error("File viewing error:", error);
            alert("Unable to connect to the server.");
        }
    }}
>
    View File
</button>

            </div>
        );
    })}
</div>
        
  
        </main>
      </div>
    );
  }

    return (
      <div className="dashboard-page">

        {/* NAVBAR */}
        <nav className="dashboard-navbar">

          <div className="dashboard-brand">

            <div className="brand-icon">
              E
            </div>

            <h2>
              EduScale
            </h2>

          </div>

          <div className="user-area">

            <div>
              <strong>
                {user.name}
              </strong>

              <small>
                {user.role}
              </small>
            </div>

            <button
              className="logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>

          </div>

        </nav>


        {/* MAIN CONTENT */}
        <main className="dashboard-content">

          {/* WELCOME */}
          <div className="welcome-box">

            <p>
              WELCOME TO EDUSCALE
            </p>

            <h1>
              Hello, {user.name} 👋
            </h1>

            <span>
              Start building and managing your college
              innovation projects.
            </span>

          </div>


          {/* ================= SUBMIT IDEA ================= */}
          {showSubmitIdea && (

            <div className="idea-form-box">

              <h2>
                Submit Your Project Idea
              </h2>

              <p>
                Share your innovative idea with the
                EduScale community.
              </p>

              <form onSubmit={handleSubmitIdea}>

                <div className="input-group">

                  <label>
                    Project Title
                  </label>

                  <input
                    type="text"
                    placeholder="Enter project title"
                    value={projectTitle}
                    onChange={(e) =>
                      setProjectTitle(e.target.value)
                    }
                    required
                  />

                </div>


                <div className="input-group">

                  <label>
                    Project Description
                  </label>

                  <textarea
                    placeholder="Describe your project idea"
                    rows="5"
                    value={projectDescription}
                    onChange={(e) =>
                      setProjectDescription(e.target.value)
                    }
                    required
                  />

                </div>


                <div className="input-group">

                  <label>
                    Technology
                  </label>

                  <input
                    type="text"
                    placeholder="Example: React, Node.js, MySQL"
                    value={projectTechnology}
                    onChange={(e) =>
                      setProjectTechnology(e.target.value)
                    }
                  />

                </div>


                <div className="idea-buttons">

                  <button
                    type="submit"
                    className="auth-button"
                    disabled={projectLoading}
                  >
                    {projectLoading
                      ? "Submitting..."
                      : "Submit Idea"}
                  </button>


                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => {
                      setShowSubmitIdea(false);
                      setProjectMessage("");
                    }}
                  >
                    Cancel
                  </button>

                </div>


                {projectMessage && (

                  <p className="login-message">
                    {projectMessage}
                  </p>

                )}

              </form>

            </div>

          )}


          {/* ================= MY PROJECTS ================= */}
         {/* ================= MY PROJECTS ================= */}
{showProjects && (

  <div className="idea-form-box">

    <div className="projects-header">

      <h2>
        My Projects
      </h2>

      <button
        className="cancel-button"
        onClick={() => {
          setShowProjects(false);
          setSelectedProject(null);
          setSelectedFile(null);
          setUploadMessage("");
          setSubmissions([]);
          setSubmissionsMessage("");
        }}
      >
        Close
      </button>

    </div>


    {/* ================= PROJECT LIST ================= */}

    {!selectedProject && (

      <>

        {projectsLoading && (
          <p>
            Loading projects...
          </p>
        )}


        {projectsMessage && (

          <p className="login-message">
            {projectsMessage}
          </p>

        )}


        {!projectsLoading &&
          !projectsMessage &&
          projects.length === 0 && (

            <p>
              You have not submitted any projects yet.
            </p>

          )}


        {!projectsLoading &&
          projects.map((project) => (

            <div
              className="project-item"
              key={project.id}
            >

              <h3>
                {project.title}
              </h3>

              <p>
                {project.description}
              </p>


              {project.technology && (

                <p>
                  <strong>
                    Technology:
                  </strong>{" "}
                  {project.technology}
                </p>

              )}


              <p>
                <strong>
                  Status:
                </strong>{" "}
                {project.status}
              </p>


              <small>
                Project ID: {project.id}
              </small>


              <div className="idea-buttons">

                <button
                  type="button"
                  className="auth-button"
                  onClick={() =>
                    handleSelectProject(project)
                  }
                >
                  Open Project
                </button>

              </div>

            </div>

          ))}

      </>

    )}


    {/* ================= PROJECT DETAILS ================= */}

    {selectedProject && (

      <div>

        <button
          type="button"
          className="cancel-button"
          onClick={() => {
            setSelectedProject(null);
            setSelectedFile(null);
            setUploadMessage("");
            setSubmissions([]);
            setSubmissionsMessage("");
          }}
        >
          ← Back to Projects
        </button>


        <div className="project-item">

          <h2>
            {selectedProject.title}
          </h2>

          <p>
            {selectedProject.description}
          </p>


          {selectedProject.technology && (

            <p>
              <strong>
                Technology:
              </strong>{" "}
              {selectedProject.technology}
            </p>

          )}


          <p>
            <strong>
              Status:
            </strong>{" "}
            {selectedProject.status}
          </p>


          <p>
            <strong>
              Project ID:
            </strong>{" "}
            {selectedProject.id}
          </p>

        </div>


        {/* ================= UPLOAD FILE ================= */}

        <div className="project-file-box">

          <h3>
            Submit Project File
          </h3>

          <p>
            Upload documents, reports, source files,
            presentations or other project-related files.
          </p>


          <form onSubmit={handleUploadProjectFile}>

            <div className="input-group">

              <label>
                Select File
              </label>

              <input
                type="file"
                onChange={(e) => {
                  setSelectedFile(
                    e.target.files?.[0] || null
                  );

                  setUploadMessage("");
                }}
              />

            </div>


            {selectedFile && (

              <p>
                Selected file:{" "}
                <strong>
                  {selectedFile.name}
                </strong>
              </p>

            )}


            <div className="idea-buttons">

              <button
                type="submit"
                className="auth-button"
                disabled={
                  uploadLoading ||
                  !selectedFile
                }
              >
                {uploadLoading
                  ? "Uploading..."
                  : "Upload Project File"}
              </button>

            </div>


            {uploadMessage && (

              <p className="login-message">
                {uploadMessage}
              </p>

            )}

          </form>

        </div>


        {/* ================= SUBMITTED FILES ================= */}

        <div className="project-file-box">

          <h3>
            Submitted Files
          </h3>


          {submissionsLoading && (

            <p>
              Loading submitted files...
            </p>

          )}


          {submissionsMessage && (

            <p className="login-message">
              {submissionsMessage}
            </p>

          )}


          {!submissionsLoading &&
            !submissionsMessage &&
            submissions.length === 0 && (

              <p>
                No files have been submitted for this
                project yet.
              </p>

            )}


          {!submissionsLoading &&
            submissions.map((submission) => (

              <div
                className="project-item"
                key={submission.id}
              >

                <h4>
                  {submission.file_url
                    ? submission.file_url.split("/").pop()
                    : "Project File"}
                </h4>


                <p>
                  <strong>
                    Submitted:
                  </strong>{" "}
                  {new Date(
                    submission.submitted_at
                  ).toLocaleString()}
                </p>


                
<button
  type="button"
  onClick={() => handleViewProjectFile(submission.file_url)}
  className="file-view-button"
>
  View File
</button>


              </div>

            ))}

        </div>

      </div>

    )}

  </div>

)}

          {/* ================= BUILD TEAM ================= */}
          {showTeam && (

            <div className="idea-form-box">

              <h2>
                Build a Team
              </h2>

              <p>
                Select one of your projects and create a team.
              </p>


              {/* SELECT PROJECT */}
              <div className="input-group">

                <label>
                  Select Project
                </label>

                <select
                  value={teamProjectId}
                  onChange={(e) => {

                    const projectId = e.target.value;

                    setTeamProjectId(projectId);
                    setTeam(null);
                    setTeamMembers([]);
                    setTeamMessage("");

                    if (projectId) {
        handleGetProjectTeam(projectId);
        handleGetRegisteredStudents();
    }
}}
                >

                  <option value="">
                    Select a project
                  </option>

                  {projects.map((project) => (

                    <option
                      key={project.id}
                      value={project.id}
                    >
                      {project.title} (Project ID: {project.id})
                    </option>

                  ))}

                </select>

              </div>


              {/* NO PROJECTS */}
              {!projectsLoading &&
                projects.length === 0 && (

                  <p className="login-message">
                    No projects found. Please submit a project first.
                  </p>

                )}


              {/* LOADING PROJECTS */}
              {projectsLoading && (

                <p>
                  Loading your projects...
                </p>

              )}


              {/* CREATE TEAM */}
              {teamProjectId &&
                !team &&
                !teamMembersLoading && (

                  <form onSubmit={handleCreateTeam}>

                    <div className="input-group">

                      <label>
                        Team Name
                      </label>

                      <input
                        type="text"
                        placeholder="Example: EduScale Team"
                        value={teamName}
                        onChange={(e) =>
                          setTeamName(e.target.value)
                        }
                        required
                      />

                    </div>


                    <div className="idea-buttons">

                      <button
                        type="submit"
                        className="auth-button"
                        disabled={teamLoading}
                      >
                        {teamLoading
                          ? "Creating..."
                          : "Create Team"}
                      </button>

                    </div>

                  </form>

                )}


              {/* TEAM LOADING */}
              {teamMembersLoading && (

                <p>
                  Loading team...
                </p>

              )}


              {/* TEAM DETAILS */}
              {!teamMembersLoading && team && (

                <div className="project-item">

                  <h3>
                    {team.team_name}
                  </h3>

                  <p>
                    <strong>
                      Team ID:
                    </strong>{" "}
                    {team.id}
                  </p>

                  <p>
                    <strong>
                      Project ID:
                    </strong>{" "}
                    {team.project_id}
                  </p>


                  <h4>
                    Team Members
                  </h4>

<h4>
    Team Members
</h4>

{/* ADD TEAM MEMBER FORM */}
<form onSubmit={handleAddTeamMember}>

    <div className="input-group">

        <label>Add Registered Student</label>

        <select
    value={newMemberStudentId}
    onChange={(e) => {
        setNewMemberStudentId(e.target.value);
        console.log("Selected Student ID:", e.target.value);
    }}
    required
>
    <option value="">Select a student</option>

    {registeredStudents.map((student) => (
        <option key={student.id} value={student.id}>
            {student.name} - {student.email}
        </option>
    ))}
</select>

    </div>

    <div className="idea-buttons">

        <button
            type="submit"
            className="auth-button"
            disabled={addingMember || studentsLoading}
        >
            {addingMember ? "Adding..." : "Add Team Member"}
        </button>

    </div>

</form>



                  {teamMembers.length === 0 ? (

                    <p>
                      No team members found.
                    </p>

                  ) : (

                    teamMembers.map((member) => (

                      <div
                        key={member.id}
                        style={{
                          padding: "8px 0",
                          borderBottom: "1px solid #ddd",
                        }}
                      >

                        <strong>
                          {member.name}
                        </strong>

                        <br />

                        <small>
                          {member.email}
                        </small>

                      </div>

                    ))

                  )}

                </div>

              )}


              {/* MESSAGE */}
              {teamMessage && (

                <p className="login-message">
                  {teamMessage}
                </p>

              )}


              {/* CLOSE */}
              <div className="idea-buttons">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => {

                    setShowTeam(false);
                    setTeamMessage("");
                    setTeam(null);
                    setTeamMembers([]);
                    setTeamProjectId("");
                    setTeamName("");

                  }}
                >
                  Close
                </button>

              </div>

            </div>

          )}


{/* ================= FACULTY MENTORS ================= */}
{showMentors && (

  <div className="idea-form-box">

    <h2>Faculty Mentors</h2>

    <p>
      Select your project and choose a faculty member
      to request project guidance.
    </p>

    {/* SELECT PROJECT */}
    <form onSubmit={handleRequestMentor}>

      <div className="input-group">

        <label>Select Project</label>

        <select
          value={mentorProjectId}
          onChange={(e) => setMentorProjectId(e.target.value)}
          required
        >

          <option value="">Select your project</option>

          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.title} (ID: {project.id})
            </option>
          ))}

        </select>

      </div>

      {/* SELECT FACULTY */}
      <div className="input-group">

        <label>Select Faculty Member</label>

        <select
          value={mentorFacultyId}
          onChange={(e) => setMentorFacultyId(e.target.value)}
          required
        >

          <option value="">Select faculty member</option>

          {facultyMembers.map((faculty) => (
            <option key={faculty.id} value={faculty.id}>
              {faculty.name} - {faculty.email}
            </option>
          ))}

        </select>

      </div>

      {projectsLoading && <p>Loading your projects...</p>}

      {facultyLoading && <p>Loading faculty members...</p>}

      {!projectsLoading && projects.length === 0 && (
        <p>No projects found. Submit a project first.</p>
      )}

      {!facultyLoading && facultyMembers.length === 0 && (
        <p>No faculty members available.</p>
      )}

      {/* SEND REQUEST */}
      <div className="idea-buttons">

        <button
          type="submit"
          className="auth-button"
          disabled={
            mentorRequestLoading ||
            projectsLoading ||
            facultyLoading ||
            projects.length === 0 ||
            facultyMembers.length === 0
          }
        >
          {mentorRequestLoading
            ? "Sending..."
            : "Send Mentor Request"}
        </button>

        <button
          type="button"
          className="cancel-button"
          onClick={() => {
            setShowMentors(false);
            setMentorMessage("");
            setMentorProjectId("");
            setMentorFacultyId("");
          }}
        >
          Close
        </button>

      </div>

    </form>

    {mentorMessage && (
      <p className="login-message">
        {mentorMessage}
      </p>
    )}

    {/* FACULTY LIST */}
    <h3>Available Faculty Members</h3>

    {facultyMembers.map((faculty) => (

      <div className="project-item" key={faculty.id}>

        <h4>{faculty.name}</h4>

        <p>{faculty.email}</p>

        <p>Faculty ID: {faculty.id}</p>

      </div>

    ))}

  </div>

)}

{/* ================= PROJECT PROGRESS PANEL ================= */}
{showProgress && (

  <div className="idea-form-box">

    <h2>Project Progress Tracker</h2>

    <p>
      Track your project milestones and monitor completion.
    </p>

    {/* SELECT PROJECT */}
    <div className="input-group">
      <label>Select Project</label>

      <select
        value={progressProjectId}
        onChange={(e) => {
          const projectId = e.target.value;
          setProgressProjectId(projectId);
          handleLoadProgress(projectId);
        }}
      >
        <option value="">-- Select Your Project --</option>

        {projects.map((project) => (
          <option key={project.id} value={project.id}>
            {project.title}
          </option>
        ))}
      </select>
    </div>

    {projectsLoading && <p>Loading projects...</p>}

    {!projectsLoading && projects.length === 0 && (
      <p>No projects found. Please submit a project first.</p>
    )}

    {/* ADD MILESTONE */}
    {progressProjectId && (

      <form onSubmit={handleAddMilestone}>

        <h3>Add New Milestone</h3>

        <div className="input-group">
          <label>Milestone Name</label>

          <input
            type="text"
            placeholder="Example: Database Development"
            value={progressMilestone}
            onChange={(e) =>
              setProgressMilestone(e.target.value)
            }
            required
          />
        </div>

        <div className="input-group">
          <label>Description</label>

          <input
            type="text"
            placeholder="Describe this milestone"
            value={progressDescription}
            onChange={(e) =>
              setProgressDescription(e.target.value)
            }
          />
        </div>

        <button
          type="submit"
          className="auth-button"
          disabled={progressSaving}
        >
          {progressSaving ? "Adding..." : "Add Milestone"}
        </button>

      </form>
    )}

    {/* PROGRESS SUMMARY */}
    {progressProjectId && !progressLoading && (

      <div className="project-item">

        <h3>Progress Summary</h3>

        <p>
          Total Milestones: {progressList.length}
        </p>

        <p>
          Completed: {
            progressList.filter(
              (item) => item.status === "Completed"
            ).length
          }
        </p>

        <p>
          Remaining: {
            progressList.filter(
              (item) => item.status !== "Completed"
            ).length
          }
        </p>

        <h3>
          Completion: {
            progressList.length === 0
              ? 0
              : Math.round(
                  (progressList.filter(
                    (item) => item.status === "Completed"
                  ).length / progressList.length) * 100
                )
          }%
        </h3>

        <progress
          value={
            progressList.length === 0
              ? 0
              : progressList.filter(
                  (item) => item.status === "Completed"
                ).length
          }
          max={progressList.length || 1}
          style={{ width: "100%", height: "18px" }}
        />

      </div>
    )}

    {/* MILESTONE LIST */}
    <h3>Project Milestones</h3>

    {progressLoading && <p>Loading milestones...</p>}

    {!progressLoading &&
      progressProjectId &&
      progressList.length === 0 && (
        <p>No milestones added yet. Add your first milestone above.</p>
      )}

    {!progressLoading && progressList.map((item) => (

      <div className="project-item" key={item.id}>

        <h4>{item.milestone}</h4>

        <p>{item.description || "No description provided."}</p>

        <p>
          <strong>Status:</strong> {item.status}
        </p>

        <div className="input-group">

          <label>Update Status</label>

          <select
            value={item.status}
            onChange={(e) =>
              handleUpdateProgress(item.id, e.target.value)
            }
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

        </div>

      </div>

    ))}

    {progressMessage && (
      <p className="login-message">
        {progressMessage}
      </p>
    )}

    {/* CLOSE */}
    <div className="idea-buttons">

      <button
        type="button"
        className="cancel-button"
        onClick={() => {
          setShowProgress(false);
          setProgressProjectId("");
          setProgressList([]);
          setProgressMessage("");
        }}
      >
        Close Progress Tracker
      </button>

    </div>

  </div>
)}

          {/* ================= DASHBOARD CARDS ================= */}
          <div className="dashboard-grid">

            {/* SUBMIT IDEA */}
            <div className="dashboard-card">

              <div className="card-icon">
                💡
              </div>

              <h3>
                Submit an Idea
              </h3>

              <p>
                Share your innovative project idea
                with the college community.
              </p>

              <button
                onClick={() => {
                  setShowSubmitIdea(true);
                  setShowProjects(false);
                  setShowTeam(false);
                }}
              >
                Submit Idea
              </button>

            </div>


            {/* MY PROJECTS */}
            <div className="dashboard-card">

              <div className="card-icon">
                📁
              </div>

              <h3>
                My Projects
              </h3>

              <p>
                View and manage your submitted
                innovation projects.
              </p>

              <button
                onClick={() =>
                  handleGetMyProjects(true)
                }
              >
                View Projects
              </button>

            </div>


            {/* BUILD TEAM */}
            <div className="dashboard-card">

              <div className="card-icon">
                👥
              </div>

              <h3>
                Build a Team
              </h3>

              <p>
                Create a team and collaborate with
                other students.
              </p>

              <button
                onClick={async () => {

                  setShowTeam(true);
                  setShowProjects(false);
                  setShowSubmitIdea(false);

                  setTeamMessage("");
                  setTeam(null);
                  setTeamMembers([]);
                  setTeamProjectId("");
                  setTeamName("");

                  // Load projects without opening My Projects
                  await handleGetMyProjects(false);

                }}
              >
                Build Team
              </button>

            </div>


            {/* MENTOR */}
            <div className="dashboard-card">

              <div className="card-icon">
                🎓
              </div>

              <h3>
                Faculty Mentors
              </h3>

              <p>
                Connect with faculty members for
                project guidance.
              </p>

              <button onClick={handleOpenMentors}>
  Find Mentor
</button>

            </div>


            {/* PROGRESS */}
            <div className="dashboard-card">

              <div className="card-icon">
                📊
              </div>

              <h3>
                Project Progress
              </h3>

              <p>
                Track your project from idea to
                completion.
              </p>

             <button onClick={handleOpenProgress}>
  View Progress
</button>

            </div>

          </div>

        </main>

      </div>
    );
  }


  // ================= LOGIN / REGISTER PAGE =================
  return (

    <div className="page">

      {/* LEFT SIDE */}
      <div className="hero-section">

        <div className="brand">

          <div className="brand-icon">
            E
          </div>

          <h1>
            EduScale
          </h1>

        </div>


        <div className="hero-content">

          <p className="small-heading">
            COLLEGE INNOVATION PLATFORM
          </p>

          <h2>
            Turn Your Ideas
            <br />
            Into <span>Innovation.</span>
          </h2>

          <p className="hero-description">
            A smart platform where students can
            submit ideas, build teams, connect
            with mentors and track their project
            journey.
          </p>


          <div className="features">

            <div className="feature">

              <div className="feature-icon">
                💡
              </div>

              <div>

                <h3>
                  Share Ideas
                </h3>

                <p>
                  Submit and manage innovative
                  project ideas.
                </p>

              </div>

            </div>


            <div className="feature">

              <div className="feature-icon">
                👥
              </div>

              <div>

                <h3>
                  Build Teams
                </h3>

                <p>
                  Find teammates and collaborate
                  together.
                </p>

              </div>

            </div>


            <div className="feature">

              <div className="feature-icon">
                🎓
              </div>

              <div>

                <h3>
                  Connect with Mentors
                </h3>

                <p>
                  Get guidance from faculty
                  members.
                </p>

              </div>

            </div>

          </div>

        </div>


        <p className="copyright">
          © 2026 EduScale • Smart & Scalable
          College Innovation
        </p>

      </div>


      {/* RIGHT SIDE */}
      <div className="auth-section">

        <div className="auth-card">

          <div className="mobile-brand">

            <div className="brand-icon">
              E
            </div>

            <h1>
              EduScale
            </h1>

          </div>


          <div className="auth-header">

            <h2>
              {isLogin
                ? "Welcome Back!"
                : "Create Account"}
            </h2>

            <p>
              {isLogin
                ? "Login to continue your innovation journey."
                : "Join the EduScale innovation community."}
            </p>

          </div>


          <form
  autoComplete="on"
  onSubmit={
    isLogin
      ? handleLogin
      : handleRegister
  }
>

            {/* NAME */}
            {!isLogin && (

              <div className="input-group">

                <label>
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  required
                />

              </div>

            )}


            {/* EMAIL */}
            <div className="input-group">

              <label>
                Email Address
              </label>

              
<input
  type="email"
  name="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  autoComplete="username"
  required
/>


            </div>


            {/* PASSWORD */}
            <div className="input-group">

              <label>
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />

            </div>


            {/* ROLE */}
{!isLogin && (
  <div className="input-group">
    <label>
      Account Type
    </label>

    <select
      value={role}
      onChange={(e) =>
        setRole(e.target.value)
      }
    >
      <option value="student">
        Student
      </option>

      <option value="faculty">
        Faculty
      </option>
    </select>
  </div>
)}

            {/* FORGOT PASSWORD */}
            {isLogin && (

              <div className="forgot">

                <span>
                  Forgot Password?
                </span>

              </div>

            )}


            {/* AUTH BUTTON */}
            <button
              type="submit"
              className="auth-button"
              disabled={loading}
            >

              {loading
                ? "Please wait..."
                : isLogin
                ? "Login to EduScale →"
                : "Create EduScale Account"}

            </button>


            {/* MESSAGE */}
            {message && (

              <p className="login-message">
                {message}
              </p>

            )}

          </form>


          <div className="divider">

            <span>
              OR
            </span>

          </div>


          {/* SWITCH LOGIN / REGISTER */}
          <p className="switch-text">

            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <span
              onClick={() => {
                setIsLogin(!isLogin);
                setMessage("");
              }}
            >

              {isLogin
                ? " Register here"
                : " Login here"}

            </span>

          </p>

        </div>

      </div>

    </div>
  );
}

export default App;

