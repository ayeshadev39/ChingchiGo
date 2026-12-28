import Complaint from '../models/Complaint.js';
import User from '../models/User.js';

// Create a complaint / SOS
export const createComplaint = async (req, res) => {
  try {
    const { subject, description } = req.body;

    if (!subject || !description) {
      return res.status(400).json({ message: 'Subject and description are required' });
    }

    const complaint = await Complaint.create({
      user_id: req.user.id,
      subject,
      description,
      status: 'pending',
    });

    res.status(201).json({ message: 'Complaint submitted successfully', complaint });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all complaints (Admin only)
export const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.findAll({
      include: [{ model: User, as: 'user', attributes: ['name', 'email', 'phone', 'role'] }],
      order: [['created_at', 'DESC']],
    });
    res.json({ complaints });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get my complaints (User)
export const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.findAll({
      where: { user_id: req.user.id },
      order: [['created_at', 'DESC']],
    });
    res.json({ complaints });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update complaint status (Admin only)
export const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const complaint = await Complaint.findByPk(req.params.id);
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    await complaint.update({ status });
    res.json({ message: 'Complaint status updated', complaint });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};