import { Router } from "express";
import authorize from "../middleware/auth.middleware.js";
import { 
  getAllSubscriptions,
  getSubscriptionById,
  createSubscription, 
  updateSubscription,
  deleteSubscription,
  cancelSubscription,
  getUserSubscriptions,
  getUpcomingRenewals
} from "../controllers/subscription.controller.js";

const subscriptionrouter = Router();

subscriptionrouter.get('/', getAllSubscriptions);
subscriptionrouter.get('/upcoming-renewals', authorize, getUpcomingRenewals);
subscriptionrouter.get('/user/:id', authorize, getUserSubscriptions);
subscriptionrouter.get('/:id', authorize, getSubscriptionById);

subscriptionrouter.post('/', authorize, createSubscription);
subscriptionrouter.put('/:id', authorize, updateSubscription);
subscriptionrouter.delete('/:id', authorize, deleteSubscription);
subscriptionrouter.put('/:id/cancel', authorize, cancelSubscription);

export default subscriptionrouter;
