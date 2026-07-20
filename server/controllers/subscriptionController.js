const Subscription = require("../models/Subscription");

// Create Subscription
const createSubscription = async (req, res) => {
  try {
    const { name, price, billingCycle, renewalDate, category } = req.body;

    const subscription = await Subscription.create({
      user: req.user.id,
      name,
      price,
      billingCycle,
      renewalDate,
      category,
    });

    res.status(201).json({
      success: true,
      message: "Subscription Created Successfully",
      subscription,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }


};
const getSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({
      user: req.user.id,
    });

    res.status(200).json({
      success: true,
      count: subscriptions.length,
      subscriptions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get All Subscriptions
// Get Single Subscription
const getSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found",
      });
    }

    res.status(200).json({
      success: true,
      subscription,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Update Subscription
const updateSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found",
      });
    }

    const updatedSubscription = await Subscription.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Subscription Updated Successfully",
      subscription: updatedSubscription,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Delete Subscription
const deleteSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found",
      });
    }

    await subscription.deleteOne();

    res.status(200).json({
      success: true,
      message: "Subscription Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createSubscription,
  getSubscriptions,
  getSubscription,
    updateSubscription,
    deleteSubscription,
    // getSubscriptions,

};