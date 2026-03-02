const express = require('express');
const router = express.Router();
const Job = require('../models/Job');

// 1. Get all jobs (Sorted by Newest)
router.get('/all', async (req, res) => {
    try {
        const jobs = await Job.find()
            .populate('postedBy', 'name email phone')          
            .populate('applicants.workerId', 'name email phone') 
            .sort({ createdAt: -1 });              // Sort by newest first
            
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Post a New Job
router.post('/post', async (req, res) => {
    console.log("📥 Incoming Job Data:", req.body); 

    const { title, category, description, budget, location } = req.body;
    
    // Safety Check: Get the ID
    const ownerId = req.body.postedBy || req.body.userId;

    if (!ownerId) {
        return res.status(400).json({ message: "User ID is missing." });
    }

    try {
        const newJob = new Job({
            title,
            category,
            description,
            budget,
            location,
            postedBy: ownerId
        });

        const savedJob = await newJob.save();
        console.log("✅ Job Saved:", savedJob);
        res.status(201).json(savedJob);
    } catch (err) {
        console.error("🔥 Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// 3. Apply for a Job (UPDATED for Status Support)
router.post('/apply/:jobId', async (req, res) => {
    try {
        const { userId } = req.body;
        
        if (!userId) {
            return res.status(400).json({ message: "User ID is missing. Please log in." });
        }

        // Check if job exists first
        const job = await Job.findById(req.params.jobId);
        if (!job) {
            return res.status(404).json({ message: "Job not found." });
        }

        // Check if already applied (We now check inside the array of objects)
        const alreadyApplied = job.applicants.some(applicant => 
            applicant.workerId.toString() === userId
        );

        if (alreadyApplied) {
            return res.status(400).json({ message: "You have already applied for this job!" });
        }

        // Push an OBJECT with status, not just the ID
        job.applicants.push({
            workerId: userId,
            status: 'pending',
            appliedAt: new Date()
        });

        await job.save();
        
        console.log(`✅ User ${userId} applied for Job ${job.title}`);
        res.json({ message: "Application Successful!" });
    } catch (err) {
        console.error("Apply Error:", err);
        res.status(500).json({ error: err.message });
    }
});

// ---------------------------------------------------------
// NEW ROUTES: ACCEPT / REJECT APPLICANTS
// ---------------------------------------------------------

// 4. Accept Applicant
router.post('/accept', async (req, res) => {
    const { jobId, applicantId } = req.body;

    try {
        const job = await Job.findById(jobId);
        if (!job) return res.status(404).json({ message: "Job not found" });

        // Find the specific applicant sub-document
        const applicant = job.applicants.id(applicantId); 
        if (!applicant) return res.status(404).json({ message: "Applicant not found" });

        applicant.status = "accepted";
        await job.save();

        res.json({ message: "Applicant accepted", job });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 5. Reject Applicant
router.post('/reject', async (req, res) => {
    const { jobId, applicantId } = req.body;

    try {
        const job = await Job.findById(jobId);
        if (!job) return res.status(404).json({ message: "Job not found" });

        const applicant = job.applicants.id(applicantId);
        if (!applicant) return res.status(404).json({ message: "Applicant not found" });

        applicant.status = "rejected";
        await job.save();

        res.json({ message: "Applicant rejected", job });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ---------------------------------------------------------
// EXISTING DASHBOARD ROUTES
// ---------------------------------------------------------

// 6. Get Jobs Posted By a Specific User
router.get('/posted-by/:userId', async (req, res) => {
    try {
        const jobs = await Job.find({ postedBy: req.params.userId })
            .populate('applicants.workerId', 'name email') // Populate applicant details here too
            .sort({ createdAt: -1 });

        res.json(jobs);
    } catch (err) {
        console.error("Error fetching user jobs:", err);
        res.status(500).json({ error: err.message });
    }
});

// 7. Delete a Job
router.delete('/:id', async (req, res) => {
    try {
        const job = await Job.findByIdAndDelete(req.params.id);
        if (!job) return res.status(404).json({ message: "Job not found" });

        res.json({ message: "Job deleted successfully" });
    } catch (err) {
        console.error("Error deleting job:", err);
        res.status(500).json({ error: err.message });
    }
});

// 8. Get Single Job by ID (For the Edit Page)
router.get('/find/:id', async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        res.status(200).json(job);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 9. Update Job Details
router.put('/update/:id', async (req, res) => {
    try {
        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id, 
            { $set: req.body }, 
            { new: true } 
        );
        res.status(200).json(updatedJob);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;