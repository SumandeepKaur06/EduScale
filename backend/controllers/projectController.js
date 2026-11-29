const db = require("../config/db");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

// ================= CREATE PROJECT =================
const createProject = (req, res) => {
    const { title, description, technology } = req.body;

    if (!title || !description) {
        return res.status(400).json({
            message: "Title and description are required"
        });
    }

    const studentId = req.user.id;

    const sql = `
        INSERT INTO projects
        (title, description, technology, student_id)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [title, description, technology || null, studentId],
        (err, result) => {
            if (err) {
                console.error(err);

                return res.status(500).json({
                    message: "Project creation failed"
                });
            }

            res.status(201).json({
                message: "Project submitted successfully!",
                projectId: result.insertId
            });
        }
    );
};


// ================= GET MY PROJECTS =================
const getMyProjects = (req, res) => {
    const studentId = req.user.id;

    const sql = `
        SELECT id, title, description, technology, status, created_at
        FROM projects
        WHERE student_id = ?
        ORDER BY created_at DESC
    `;

    db.query(sql, [studentId], (err, results) => {
        if (err) {
            console.error(err);

            return res.status(500).json({
                message: "Failed to fetch projects"
            });
        }

        res.json({
            message: "Projects fetched successfully!",
            projects: results
        });
    });
};


// ================= UPDATE PROJECT STATUS =================
const updateProjectStatus = (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
        "Pending",
        "Approved",
        "In Progress",
        "Completed",
        "Rejected"
    ];

    if (!status) {
        return res.status(400).json({
            message: "Status is required"
        });
    }

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid project status"
        });
    }

    const sql = `
        UPDATE projects
        SET status = ?
        WHERE id = ?
    `;

    db.query(sql, [status, id], (err, result) => {
        if (err) {
            console.error(err);

            return res.status(500).json({
                message: "Failed to update project status"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.json({
            message: "Project status updated successfully!",
            projectId: id,
            status: status
        });
    });
};


// ================= CREATE TEAM =================
const createTeam = (req, res) => {
    const { project_id, team_name } = req.body;

    if (!project_id || !team_name) {
        return res.status(400).json({
            message: "Project ID and team name are required"
        });
    }

    const sql = `
        INSERT INTO teams (project_id, team_name)
        VALUES (?, ?)
    `;

    db.query(sql, [project_id, team_name], (err, result) => {
        if (err) {
            console.error(err);

            return res.status(500).json({
                message: "Team creation failed"
            });
        }

        res.status(201).json({
            message: "Team created successfully!",
            teamId: result.insertId
        });
    });
};


// ================= ADD TEAM MEMBER =================
const addTeamMember = (req, res) => {
    const { team_id, student_id } = req.body;

    if (!team_id || !student_id) {
        return res.status(400).json({
            message: "Team ID and student ID are required"
        });
    }

    const sql = `
        INSERT INTO team_members (team_id, student_id)
        VALUES (?, ?)
    `;

    db.query(sql, [team_id, student_id], (err, result) => {
        if (err) {
            console.error(err);

            return res.status(500).json({
                message: "Failed to add team member"
            });
        }

        res.status(201).json({
            message: "Team member added successfully!",
            memberId: result.insertId
        });
    });
};


// ================= GET TEAM MEMBERS =================
const getTeamMembers = (req, res) => {
    const { team_id } = req.params;

    const sql = `
        SELECT
            tm.id,
            tm.team_id,
            u.id AS student_id,
            u.name,
            u.email
        FROM team_members tm
        JOIN users u ON tm.student_id = u.id
        WHERE tm.team_id = ?
        ORDER BY u.name
    `;

    db.query(sql, [team_id], (err, results) => {
        if (err) {
            console.error(err);

            return res.status(500).json({
                message: "Failed to fetch team members"
            });
        }

        res.json({
            message: "Team members fetched successfully!",
            members: results
        });
    });
};



// ================= REQUEST MENTOR =================
const requestMentor = (req, res) => {
    const { project_id, faculty_id } = req.body;
    const studentId = req.user.id;

    // Only students can request mentors
    if (req.user.role !== "student") {
        return res.status(403).json({
            message: "Only students can request a mentor"
        });
    }

    if (!project_id || !faculty_id) {
        return res.status(400).json({
            message: "Project ID and faculty ID are required"
        });
    }

    // Check whether the project belongs to the logged-in student
    const projectSql = `
        SELECT id FROM projects
        WHERE id = ? AND student_id = ?
    `;

    db.query(projectSql, [project_id, studentId], (err, projects) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Failed to verify project"
            });
        }

        if (projects.length === 0) {
            return res.status(403).json({
                message: "You can request a mentor only for your own project"
            });
        }

        // Verify that the selected faculty member exists
        const facultySql = `
            SELECT id FROM users
            WHERE id = ? AND role = 'faculty'
        `;

        db.query(facultySql, [faculty_id], (err, faculty) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    message: "Failed to verify faculty"
                });
            }

            if (faculty.length === 0) {
                return res.status(404).json({
                    message: "Faculty member not found"
                });
            }

            const insertSql = `
                INSERT INTO mentors (faculty_id, project_id)
                VALUES (?, ?)
            `;

            db.query(
                insertSql,
                [faculty_id, project_id],
                (err, result) => {
                    if (err) {
                        console.error(err);
                        return res.status(500).json({
                            message: "Mentor request failed"
                        });
                    }

                    res.status(201).json({
                        message: "Mentor request sent successfully!",
                        mentorRequestId: result.insertId
                    });
                }
            );
        });
    });
};

// ================= GET MENTOR REQUESTS =================

const getMentorRequests = (req, res) => {

    if (req.user.role !== "faculty") {
        return res.status(403).json({
            message: "Only faculty members can view mentor requests"
        });
    }

    const facultyId = req.user.id;

    const sql = `
        SELECT
            m.id,
            m.project_id,
            m.faculty_id,
            m.status,
            m.created_at,
            p.title AS project_title,
            p.description AS project_description,
            u.name AS student_name,
            u.email AS student_email
        FROM mentors m
        JOIN projects p ON m.project_id = p.id
        JOIN users u ON p.student_id = u.id
        WHERE m.faculty_id = ?
        ORDER BY m.created_at DESC
    `;

    db.query(sql, [facultyId], (err, results) => {
        if (err) {
            console.error(err);

            return res.status(500).json({
                message: "Failed to fetch mentor requests"
            });
        }

        res.json({
            message: "Mentor requests fetched successfully!",
            requests: results
        });
    });
};


// ================= UPDATE MENTOR REQUEST =================

const updateMentorRequest = (req, res) => {
    if (req.user.role !== "faculty") {
    return res.status(403).json({
        message: "Only faculty members can update mentor requests"
    });
}
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ["Accepted", "Rejected"];

    if (!status) {
        return res.status(400).json({
            message: "Status is required"
        });
    }

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid mentor request status"
        });
    }

    const facultyId = req.user.id;

    const sql = `
        UPDATE mentors
        SET status = ?
        WHERE id = ? AND faculty_id = ?
    `;

    db.query(
        sql,
        [status, id, facultyId],
        (err, result) => {
            if (err) {
                console.error(err);

                return res.status(500).json({
                    message: "Failed to update mentor request"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Mentor request not found"
                });
            }

            res.json({
                message: "Mentor request updated successfully!",
                requestId: id,
                status: status
            });
        }
    );
};



// ================= CREATE PROJECT PROGRESS =================
const createProgress = (req, res) => {
    const { project_id, milestone, description } = req.body;
    const studentId = req.user.id;

    if (!project_id || !milestone || !milestone.trim()) {
        return res.status(400).json({
            message: "Project ID and milestone are required"
        });
    }

    // Check that this project belongs to the logged-in student
    const checkSql = `
        SELECT id FROM projects
        WHERE id = ? AND student_id = ?
    `;

    db.query(checkSql, [project_id, studentId], (err, projects) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Failed to verify project ownership"
            });
        }

        if (projects.length === 0) {
            return res.status(403).json({
                message: "You are not authorized to add milestones to this project"
            });
        }

        const insertSql = `
            INSERT INTO progress
            (project_id, milestone, description)
            VALUES (?, ?, ?)
        `;

        db.query(
            insertSql,
            [project_id, milestone.trim(), description || null],
            (err, result) => {
                if (err) {
                    console.error(err);
                    return res.status(500).json({
                        message: "Failed to create milestone"
                    });
                }

                res.status(201).json({
                    message: "Milestone created successfully!",
                    progressId: result.insertId
                });
            }
        );
    });
};


// ================= GET PROJECT PROGRESS =================
const getProjectProgress = (req, res) => {
    const { project_id } = req.params;
    const studentId = req.user.id;

    const sql = `
        SELECT
            progress.id,
            progress.project_id,
            progress.milestone,
            progress.description,
            progress.status,
            progress.updated_at
        FROM progress
        INNER JOIN projects
            ON progress.project_id = projects.id
        WHERE progress.project_id = ?
          AND projects.student_id = ?
        ORDER BY progress.updated_at DESC
    `;

    db.query(sql, [project_id, studentId], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Failed to fetch project progress"
            });
        }

        res.json({
            message: "Project progress fetched successfully!",
            progress: results
        });
    });
};


// ================= UPDATE PROGRESS STATUS =================
const updateProgressStatus = (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const studentId = req.user.id;

    const allowedStatuses = [
        "Pending",
        "In Progress",
        "Completed"
    ];

    if (!status || !allowedStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid progress status"
        });
    }

    // Verify that the milestone belongs to the logged-in student's project
    const checkSql = `
        SELECT progress.id
        FROM progress
        INNER JOIN projects
            ON progress.project_id = projects.id
        WHERE progress.id = ?
          AND projects.student_id = ?
    `;

    db.query(checkSql, [id, studentId], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Failed to verify milestone ownership"
            });
        }

        if (results.length === 0) {
            return res.status(403).json({
                message: "Milestone not found or you are not authorized to update it"
            });
        }

        const updateSql = `
            UPDATE progress
            SET status = ?
            WHERE id = ?
        `;

        db.query(updateSql, [status, id], (err) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    message: "Failed to update progress status"
                });
            }

            res.json({
                message: "Progress status updated successfully!",
                progressId: id,
                status: status
            });
        });
    });
};

// ================= UPLOAD PROJECT FILE =================
// ================= UPLOAD PROJECT FILE =================
const uploadProjectFile = (req, res) => {
    const { project_id } = req.body;

    if (!project_id) {
        return res.status(400).json({
            message: "Project ID is required"
        });
    }

    if (!req.file) {
        return res.status(400).json({
            message: "Please select a file"
        });
    }

    // Verify project ownership before saving the file
    const checkSql = `
        SELECT id
        FROM projects
        WHERE id = ? AND student_id = ?
    `;

    db.query(
        checkSql,
        [project_id, req.user.id],
        (checkErr, results) => {
            if (checkErr) {
                console.error(checkErr);

                return res.status(500).json({
                    message: "Project verification failed"
                });
            }

            if (results.length === 0) {
                return res.status(403).json({
                    message: "You are not authorized to upload files to this project"
                });
            }

            // Save file only after ownership is verified
            const uploadDir = path.join(__dirname, "..", "uploads");

            const extension = path.extname(
                req.file.originalname
            ).toLowerCase();

            const safeFileName =
                Date.now() +
                "-" +
                crypto.randomBytes(8).toString("hex") +
                extension;

            const filePath = path.join(
                uploadDir,
                safeFileName
            );

            const fileUrl = `/uploads/${safeFileName}`;

            fs.mkdir(
                uploadDir,
                { recursive: true },
                (mkdirErr) => {
                    if (mkdirErr) {
                        console.error(mkdirErr);

                        return res.status(500).json({
                            message: "Unable to prepare upload folder"
                        });
                    }

                    fs.writeFile(
                        filePath,
                        req.file.buffer,
                        (writeErr) => {
                            if (writeErr) {
                                console.error(writeErr);

                                return res.status(500).json({
                                    message: "File could not be saved"
                                });
                            }

                            const insertSql = `
                                INSERT INTO submissions
                                (project_id, file_url)
                                VALUES (?, ?)
                            `;

                            db.query(
                                insertSql,
                                [project_id, fileUrl],
                                (err, result) => {
                                    if (err) {
                                        console.error(err);

                                        // Remove file if database insertion fails
                                        fs.unlink(filePath, () => {});

                                        return res.status(500).json({
                                            message: "File submission failed"
                                        });
                                    }

                                    res.status(201).json({
                                        message: "File uploaded successfully!",
                                        submissionId: result.insertId,
                                        fileUrl: fileUrl
                                    });
                                }
                            );
                        }
                    );
                }
            );
        }
    );
};

// ================= GET PROJECT SUBMISSIONS =================
// ================= GET PROJECT SUBMISSIONS =================
const getProjectSubmissions = (req, res) => {
    const { project_id } = req.params;

    // Verify project ownership
    const checkSql = `
        SELECT id
        FROM projects
        WHERE id = ? AND student_id = ?
    `;

    db.query(
        checkSql,
        [project_id, req.user.id],
        (checkErr, results) => {
            if (checkErr) {
                console.error(checkErr);

                return res.status(500).json({
                    message: "Project verification failed"
                });
            }

            if (results.length === 0) {
                return res.status(403).json({
                    message: "You are not authorized to view these submissions"
                });
            }

            const sql = `
                SELECT
                    id,
                    project_id,
                    file_url,
                    submitted_at
                FROM submissions
                WHERE project_id = ?
                ORDER BY submitted_at DESC
            `;

            db.query(
                sql,
                [project_id],
                (err, submissions) => {
                    if (err) {
                        console.error(err);

                        return res.status(500).json({
                            message: "Failed to fetch submissions"
                        });
                    }

                    res.json({
                        message: "Submissions fetched successfully!",
                        submissions: submissions
                    });
                }
            );
        }
    );
};

// ================= GET FACULTY PROJECT SUBMISSIONS =================
const getFacultyProjectSubmissions = (req, res) => {
    if (req.user.role !== "faculty") {
        return res.status(403).json({
            message: "Only faculty members can view student submissions"
        });
    }

    const facultyId = req.user.id;

    const sql = `
        SELECT
            submissions.id,
            submissions.project_id,
            submissions.file_url,
            submissions.submitted_at,
            projects.title AS project_title,
            users.name AS student_name,
            users.email AS student_email
        FROM mentors
        INNER JOIN projects
            ON mentors.project_id = projects.id
        INNER JOIN submissions
            ON projects.id = submissions.project_id
        INNER JOIN users
            ON projects.student_id = users.id
        WHERE mentors.faculty_id = ?
          AND mentors.status = 'Accepted'
        ORDER BY submissions.submitted_at DESC
    `;

    db.query(sql, [facultyId], (err, results) => {
        if (err) {
            console.error("Faculty submissions error:", err);

            return res.status(500).json({
                message: "Failed to fetch student submissions"
            });
        }

        res.json({
            message: "Faculty submissions fetched successfully",
            submissions: results
        });
    });
};


 // ================= SECURE PROJECT FILE VIEW =================
const viewProjectFile = (req, res) => {
    const filename = path.basename(req.params.filename);
    const fileUrl = `/uploads/${filename}`;

    const sql = `
        SELECT submissions.file_url
        FROM submissions
        INNER JOIN projects
            ON submissions.project_id = projects.id
        WHERE submissions.file_url = ?
          AND (
              projects.student_id = ?
              OR (
                  ? = 'faculty'
                  AND EXISTS (
                      SELECT 1
                      FROM mentors
                      WHERE mentors.project_id = projects.id
                        AND mentors.faculty_id = ?
                        AND mentors.status = 'Accepted'
                  )
              )
          )
    `;

    db.query(
        sql,
        [fileUrl, req.user.id, req.user.role, req.user.id],
        (err, results) => {
            if (err) {
                console.error("File access verification error:", err);

                return res.status(500).json({
                    message: "Unable to verify file access"
                });
            }

            if (results.length === 0) {
                return res.status(403).json({
                    message: "You are not authorized to access this file"
                });
            }

            const filePath = path.join(
                __dirname,
                "..",
                "uploads",
                filename
            );

            res.sendFile(filePath, (sendErr) => {
                if (sendErr && !res.headersSent) {
                    res.status(404).json({
                        message: "File not found"
                    });
                }
            });
        }
    );
};


// ================= GET FACULTY MEMBERS =================
const getFacultyMembers = (req, res) => {
    const sql = `
        SELECT id, name, email
        FROM users
        WHERE role = 'faculty'
        ORDER BY name ASC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.error("Get faculty members error:", err);

            return res.status(500).json({
                message: "Failed to fetch faculty members"
            });
        }

        res.json({
            message: "Faculty members fetched successfully",
            faculty: results
        });
    });
};

// ================= GET REGISTERED STUDENTS =================
const getRegisteredStudents = (req, res) => {

    const sql = `
        SELECT id, name, email
        FROM users
        WHERE role = 'student'
        ORDER BY name ASC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.error("Get registered students error:", err);

            return res.status(500).json({
                message: "Failed to fetch registered students"
            });
        }

        res.json({
            message: "Students fetched successfully",
            students: results
        });

    });

};
// ================= GET PROJECT TEAM =================
const getProjectTeam = (req, res) => {
    const { project_id } = req.params;

    const sql = `
        SELECT
            t.id,
            t.project_id,
            t.team_name,
            t.created_at
        FROM teams t
        WHERE t.project_id = ?
        LIMIT 1
    `;

    db.query(sql, [project_id], (err, results) => {
        if (err) {
            console.error(err);

            return res.status(500).json({
                message: "Failed to fetch project team"
            });
        }

        if (results.length === 0) {
            return res.json({
                message: "No team found for this project",
                team: null
            });
        }

        res.json({
            message: "Project team fetched successfully!",
            team: results[0]
        });
    });
};


const getFacultyAssignedProjects = (req, res) => {
    if (req.user.role !== "faculty") {
        return res.status(403).json({
            message: "Only faculty members can view assigned projects"
        });
    }

    const facultyId = req.user.id;

    const sql = `
        SELECT
            p.id,
            p.title,
            p.description,
            p.status,
            p.created_at,
            u.name AS student_name,
            u.email AS student_email,
            m.status AS mentor_status
        FROM mentors m
        JOIN projects p ON m.project_id = p.id
        JOIN users u ON p.student_id = u.id
        WHERE m.faculty_id = ?
          AND m.status = 'Accepted'
        ORDER BY p.created_at DESC
    `;

    db.query(sql, [facultyId], (err, results) => {
        if (err) {
            console.error("Faculty assigned projects error:", err);

            return res.status(500).json({
                message: "Failed to fetch assigned projects"
            });
        }

        res.json({
            message: "Assigned projects fetched successfully",
            projects: results
        });
    });
};


// ================= GET FACULTY PROJECT PROGRESS =================
const getFacultyProjectProgress = (req, res) => {
    if (req.user.role !== "faculty") {
        return res.status(403).json({
            message: "Only faculty members can view project progress"
        });
    }

    const facultyId = req.user.id;

    const sql = `
        SELECT
            progress.id,
            progress.project_id,
            progress.milestone,
            progress.description,
            progress.status,
            progress.updated_at,
            projects.title AS project_title,
            users.name AS student_name,
            users.email AS student_email
        FROM mentors
        INNER JOIN projects
            ON mentors.project_id = projects.id
        INNER JOIN progress
            ON projects.id = progress.project_id
        INNER JOIN users
            ON projects.student_id = users.id
        WHERE mentors.faculty_id = ?
          AND mentors.status = 'Accepted'
        ORDER BY progress.updated_at DESC
    `;

    db.query(sql, [facultyId], (err, results) => {
        if (err) {
            console.error("Faculty progress error:", err);

            return res.status(500).json({
                message: "Failed to fetch project progress"
            });
        }

        res.json({
            message: "Faculty project progress fetched successfully",
            progress: results
        });
    });
};

// ================= EXPORTS =================
// ================= EXPORTS =================
module.exports = {
    createProject,
    getMyProjects,
    getFacultyAssignedProjects,
    getFacultyMembers,
    getProjectTeam,
    updateProjectStatus,
    createTeam,
    addTeamMember,
    getTeamMembers,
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
};