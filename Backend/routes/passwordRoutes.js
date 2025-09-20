const express = require('express');
const router = express.Router();
const Password = require('../models/Password');

// @desc    Get all passwords
// @route   GET /api/passwords
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, search, favorite } = req.query;
    let query = {};

    // Filter by category
    if (category && category !== 'all') {
      query.category = category;
    }

    // Filter by favorites
    if (favorite === 'true') {
      query.isFavorite = true;
    }

    // Search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { website: { $regex: search, $options: 'i' } },
        { username: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const passwords = await Password.find(query)
      .select('-password') // Exclude password field for security
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: passwords.length,
      data: passwords
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// @desc    Get single password by ID
// @route   GET /api/passwords/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const password = await Password.findById(req.params.id);

    if (!password) {
      return res.status(404).json({
        success: false,
        message: 'Password not found'
      });
    }

    res.status(200).json({
      success: true,
      data: password
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// @desc    Create new password
// @route   POST /api/passwords
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { title, website, username, email, password, category, notes, isFavorite } = req.body;

    // Validation
    if (!title || !website || !username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, website, username, and password'
      });
    }

    const newPassword = await Password.create({
      title,
      website,
      username,
      email,
      password,
      category,
      notes,
      isFavorite
    });

    // Return password without the actual password field
    const passwordResponse = await Password.findById(newPassword._id).select('-password');

    res.status(201).json({
      success: true,
      message: 'Password created successfully',
      data: passwordResponse
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        errors: messages
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// @desc    Update password
// @route   PUT /api/passwords/:id
// @access  Public
router.put('/:id', async (req, res) => {
  try {
    const password = await Password.findById(req.params.id);

    if (!password) {
      return res.status(404).json({
        success: false,
        message: 'Password not found'
      });
    }

    const updatedPassword = await Password.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    ).select('-password');

    res.status(200).json({
      success: true,
      message: 'Password updated successfully',
      data: updatedPassword
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        errors: messages
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// @desc    Delete password
// @route   DELETE /api/passwords/:id
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const password = await Password.findById(req.params.id);

    if (!password) {
      return res.status(404).json({
        success: false,
        message: 'Password not found'
      });
    }

    await Password.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Password deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// @desc    Toggle favorite status
// @route   PATCH /api/passwords/:id/favorite
// @access  Public
router.patch('/:id/favorite', async (req, res) => {
  try {
    const password = await Password.findById(req.params.id);

    if (!password) {
      return res.status(404).json({
        success: false,
        message: 'Password not found'
      });
    }

    password.isFavorite = !password.isFavorite;
    await password.save();

    const updatedPassword = await Password.findById(req.params.id).select('-password');

    res.status(200).json({
      success: true,
      message: `Password ${password.isFavorite ? 'added to' : 'removed from'} favorites`,
      data: updatedPassword
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

module.exports = router;
