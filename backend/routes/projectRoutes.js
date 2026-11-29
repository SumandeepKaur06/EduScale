const express = require("express");
const multer = require("multer");

const {
    createProject,
    getMyProjects,
    getFacultyAssignedProjects,
    getFacultyMembers,
    updateProjectStatus,
    createTeam,
    addTeamMember,
    getTeamMembers,
    getProjectTeam,
    requestMentor,
    getMentorRequests,
    updateMentorRequest,
    createProgress,
    getProjectProgress,
    getFacultyProjectProgress,
    updateProgressStatus,
    uploadProjectFile,
    getProjectSubmissions,
    viewProjectFile,
    getFacultyProjectSubmissions,
    getRegisteredStudents
} = require("../controllers/projectController");

const authenticateToken = require("../middleware/authMiddleware");

const router = express.Router();


// ================= MULTER CONFIGURATION =================
// ================= MULTER CONFIGURATION =================

const upload = multer({
    storage: multer.memoryStorage()
});
// ================= PROJECT ROUTES =================

router.post(
    "/create",
    authenticateToken,
    createProject
);

router.get(
    "/my-projects",
    authenticateToken,
    getMyProjects
);

router.get(
    "/faculty/assigned-projects",
    authenticateToken,
    getFacultyAssignedProjects
);

// FACULTY VIEW PROJECT PROGRESS
router.get(
    "/faculty/project-progress",
    authenticateToken,
    getFacultyProjectProgress
);

// FACULTY VIEW STUDENT SUBMISSIONS
router.get(
    "/faculty/submissions",
    authenticateToken,
    getFacultyProjectSubmissions
);
// FACULTY VIEW STUDENT SUBMISSIONS
router.get(
    "/faculty/submissions",
    authenticateToken,
    getFacultyProjectSubmissions
);
router.put(
    "/status/:id",
    authenticateToken,
    updateProjectStatus
);


// ================= TEAM ROUTES =================

router.post(
    "/teams",
    authenticateToken,
    createTeam
);

router.post(
    "/teams/members",
    authenticateToken,
    addTeamMember
);

router.get(
    "/teams/:team_id/members",
    authenticateToken,
    getTeamMembers
);
router.get(
    "/teams/project/:project_id",
    authenticateToken,
    getProjectTeam
);

// GET REGISTERED STUDENTS
router.get(
    "/students",
    authenticateToken,
    getRegisteredStudents
);
// ================= FACULTY ROUTE =================

router.get(
    "/faculty",
    authenticateToken,
    getFacultyMembers
);
// ================= MENTOR ROUTES =================

router.post(
    "/mentors/request",
    authenticateToken,
    requestMentor
);

router.get(
    "/mentors/requests",
    authenticateToken,
    getMentorRequests
);

router.put(
    "/mentors/request/:id",
    authenticateToken,
    updateMentorRequest
);


// ================= PROGRESS ROUTES =================

router.post(
    "/progress",
    authenticateToken,
    createProgress
);

router.get(
    "/progress/:project_id",
    authenticateToken,
    getProjectProgress
);

router.put(
    "/progress/:id",
    authenticateToken,
    updateProgressStatus
);


// ================= FILE UPLOAD ROUTES =================

router.post(
    "/upload",
    authenticateToken,
    upload.single("file"),
    uploadProjectFile
);

router.get(
    "/submissions/:project_id",
    authenticateToken,
    getProjectSubmissions
);

router.get(
    "/files/:filename",
    authenticateToken,
    viewProjectFile
);

// ================= EXPORT ROUTER =================

module.exports = router;