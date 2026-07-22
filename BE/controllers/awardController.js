import Award from "../models/award.js";

//create award
const createAward = async (req, res) => {
  try {
    const { name, description, iconUrl, criteria } = req.body;

    const existingAward = await Award.findOne({ name });

    if (existingAward) {
      return res.status(400).json({
        success: false,
        message: "Award already exists.",
      });
    }

    const award = await Award.create({
      name,
      description,
      iconUrl,
      criteria,
    });

    res.status(201).json({
      success: true,
      message: "Award created successfully.",
      award,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//get all awards
const getAllAwards = async (req, res) => {
  try {
    const awards = await Award.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: awards.length,
      awards,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//get award by id
const getAwardById = async (req, res) => {
  try {
    const award = await Award.findById(req.params.id);

    if (!award) {
      return res.status(404).json({
        success: false,
        message: "Award not found.",
      });
    }

    res.status(200).json({
      success: true,
      award,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//Update award
const updateAward = async (req, res) => {
  try {
    const { name, description, iconUrl, criteria } = req.body;

    const award = await Award.findById(req.params.id);

    if (!award) {
      return res.status(404).json({
        success: false,
        message: "Award not found.",
      });
    }

    award.name = name || award.name;
    award.description = description || award.description;
    award.iconUrl = iconUrl || award.iconUrl;
    award.criteria = criteria || award.criteria;

    await award.save();

    res.status(200).json({
      success: true,
      message: "Award updated successfully.",
      award,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//Delete Award
const deleteAward = async (req, res) => {
  try {
    const award = await Award.findById(req.params.id);

    if (!award) {
      return res.status(404).json({
        success: false,
        message: "Award not found.",
      });
    }

    await award.deleteOne();

    res.status(200).json({
      success: true,
      message: "Award deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export{
    createAward,
    getAllAwards,
    getAwardById,
    updateAward,
    deleteAward
}