import Food from '../models/Food.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../services/cloudinary.js';

// @desc    Get all foods (with filters)
// @route   GET /api/foods
// @access  Public
export const getFoods = async (req, res) => {
  try {
    const { category, search, isAvailable, isVegetarian, sort } = req.query;

    // Build query
    let query = {};

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (isAvailable !== undefined) {
      query.isAvailable = isAvailable === 'true';
    }

    if (isVegetarian !== undefined) {
      query.isVegetarian = isVegetarian === 'true';
    }

    // Sort options
    let sortOption = {};
    if (sort === 'price_low') {
      sortOption = { price: 1 };
    } else if (sort === 'price_high') {
      sortOption = { price: -1 };
    } else if (sort === 'rating') {
      sortOption = { 'ratings.average': -1 };
    } else {
      sortOption = { createdAt: -1 };
    }

    const foods = await Food.find(query).sort(sortOption);

    res.status(200).json({
      success: true,
      count: foods.length,
      data: foods
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single food
// @route   GET /api/foods/:id
// @access  Public
export const getFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food not found'
      });
    }

    res.status(200).json({
      success: true,
      data: food
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get food categories
// @route   GET /api/foods/categories/list
// @access  Public
export const getCategories = async (req, res) => {
  try {
    const categories = await Food.distinct('category');

    res.status(200).json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create food (Admin only)
// @route   POST /api/foods
// @access  Private/Admin
export const createFood = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      isAvailable,
      isSeasonal,
      tags,
      preparationTime,
      calories,
      ingredients,
      isVegetarian,
      spiceLevel
    } = req.body;

    // Check if image is uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload food image'
      });
    }

    // Upload image to Cloudinary
    const result = await uploadToCloudinary(req.file.buffer, 'food-items');

    // Create food
    const food = await Food.create({
      name,
      description,
      price,
      category,
      image: {
        public_id: result.public_id,
        url: result.url
      },
      isAvailable,
      isSeasonal,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      preparationTime,
      calories,
      ingredients: ingredients ? ingredients.split(',').map(ing => ing.trim()) : [],
      isVegetarian,
      spiceLevel
    });

    res.status(201).json({
      success: true,
      message: 'Food created successfully',
      data: food
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update food (Admin only)
// @route   PUT /api/foods/:id
// @access  Private/Admin
export const updateFood = async (req, res) => {
  try {
    let food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food not found'
      });
    }

    const updateData = { ...req.body };

    // If new image is uploaded
    if (req.file) {
      // Delete old image from Cloudinary
      await deleteFromCloudinary(food.image.public_id);

      // Upload new image
      const result = await uploadToCloudinary(req.file.buffer, 'food-items');
      updateData.image = {
        public_id: result.public_id,
        url: result.url
      };
    }

    // Handle array fields
    if (req.body.tags) {
      updateData.tags = req.body.tags.split(',').map(tag => tag.trim());
    }
    if (req.body.ingredients) {
      updateData.ingredients = req.body.ingredients.split(',').map(ing => ing.trim());
    }

    food = await Food.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      message: 'Food updated successfully',
      data: food
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete food (Admin only)
// @route   DELETE /api/foods/:id
// @access  Private/Admin
export const deleteFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food not found'
      });
    }

    // Delete image from Cloudinary
    await deleteFromCloudinary(food.image.public_id);

    await food.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Food deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Toggle food availability (Admin only)
// @route   PATCH /api/foods/:id/availability
// @access  Private/Admin
export const toggleAvailability = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food not found'
      });
    }

    food.isAvailable = !food.isAvailable;
    await food.save();

    res.status(200).json({
      success: true,
      message: `Food ${food.isAvailable ? 'enabled' : 'disabled'} successfully`,
      data: food
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
