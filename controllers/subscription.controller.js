import Subscription from '../models/subscription.model.js'
import { workflowClient } from '../config/upstash.js'
import { SERVER_URL } from '../config/env.js'
import dayjs from 'dayjs'

export const getAllSubscriptions = async (req, res, next) => {
  try {
    const subscriptions = await Subscription.find().populate('user', 'name email');
    res.status(200).json({ success: true, data: subscriptions });
  } catch (e) {
    next(e);
  }
}

export const getSubscriptionById = async (req, res, next) => {
  try {
    const subscription = await Subscription.findById(req.params.id).populate('user', 'name email');
    
    if (!subscription) {
      const error = new Error('Subscription not found');
      error.statusCode = 404;
      throw error;
    }

    // Check if the user is the owner of this subscription
    if (req.user.id !== subscription.user._id.toString()) {
      const error = new Error('You are not authorized to view this subscription');
      error.statusCode = 403;
      throw error;
    }

    res.status(200).json({ success: true, data: subscription });
  } catch (e) {
    next(e);
  }
}

export const createSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.create({
      ...req.body,
      user: req.user._id,
    });

    // Trigger workflow for email reminders
    try {
      const { workflowRunId } = await workflowClient.trigger({
        url: `${SERVER_URL}/api/v1/workflows/subscription/reminder`,
        body: {
          subscriptionId: subscription.id,
        },
        headers: {
          'content-type': 'application/json',
        },
        retries: 0,
      })

      res.status(201).json({ success: true, data: { subscription, workflowRunId } });
    } catch (workflowError) {
      console.log('Workflow trigger failed:', workflowError.message);
      // Still return success for subscription creation even if workflow fails
      res.status(201).json({ success: true, data: { subscription, workflowRunId: null } });
    }
  } catch (e) {
    next(e);
  }
}

export const updateSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findById(req.params.id);
    
    if (!subscription) {
      const error = new Error('Subscription not found');
      error.statusCode = 404;
      throw error;
    }

    // Check if the user is the owner of this subscription
    if (req.user.id !== subscription.user.toString()) {
      const error = new Error('You are not authorized to update this subscription');
      error.statusCode = 403;
      throw error;
    }

    const updatedSubscription = await Subscription.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('user', 'name email');

    res.status(200).json({ success: true, data: updatedSubscription });
  } catch (e) {
    next(e);
  }
}

export const deleteSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findById(req.params.id);
    
    if (!subscription) {
      const error = new Error('Subscription not found');
      error.statusCode = 404;
      throw error;
    }

    // Check if the user is the owner of this subscription
    if (req.user.id !== subscription.user.toString()) {
      const error = new Error('You are not authorized to delete this subscription');
      error.statusCode = 403;
      throw error;
    }

    await Subscription.findByIdAndDelete(req.params.id);

    res.status(200).json({ success: true, message: 'Subscription deleted successfully' });
  } catch (e) {
    next(e);
  }
}

export const cancelSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findById(req.params.id);
    
    if (!subscription) {
      const error = new Error('Subscription not found');
      error.statusCode = 404;
      throw error;
    }

    // Check if the user is the owner of this subscription
    if (req.user.id !== subscription.user.toString()) {
      const error = new Error('You are not authorized to cancel this subscription');
      error.statusCode = 403;
      throw error;
    }

    if (subscription.status === 'cancelled') {
      const error = new Error('Subscription is already cancelled');
      error.statusCode = 400;
      throw error;
    }

    const cancelledSubscription = await Subscription.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true, runValidators: true }
    ).populate('user', 'name email');

    res.status(200).json({ 
      success: true, 
      message: 'Subscription cancelled successfully',
      data: cancelledSubscription 
    });
  } catch (e) {
    next(e);
  }
}

export const getUserSubscriptions = async (req, res, next) => {
  try {
    // Check if the user is the same as the one in the token
    if(req.user.id !== req.params.id) {
      const error = new Error('You are not the owner of this account');
      error.statusCode = 401;
      throw error;
    }

    const subscriptions = await Subscription.find({ user: req.params.id });

    res.status(200).json({ success: true, data: subscriptions });
  } catch (e) {
    next(e);
  }
}

export const getUpcomingRenewals = async (req, res, next) => {
  try {
    const { days = 30 } = req.query; // Default to 30 days
    const daysAhead = parseInt(days);
    
    const today = dayjs().startOf('day');
    const futureDate = today.add(daysAhead, 'day').endOf('day');

    const upcomingRenewals = await Subscription.find({
      user: req.user._id,
      status: 'active',
      renewalDate: {
        $gte: today.toDate(),
        $lte: futureDate.toDate()
      }
    }).sort({ renewalDate: 1 });

    // Group by days until renewal
    const groupedRenewals = upcomingRenewals.map(subscription => ({
      ...subscription.toObject(),
      daysUntilRenewal: dayjs(subscription.renewalDate).diff(today, 'day')
    }));

    res.status(200).json({ 
      success: true, 
      data: groupedRenewals,
      count: groupedRenewals.length,
      period: `${daysAhead} days`
    });
  } catch (e) {
    next(e);
  }
}