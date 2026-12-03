const Subscriber = require('../models/Subscriber');


const subscribeUser = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, error: 'Please provide an email address' });
    }

    // Check if email already exists
    const existingSubscriber = await Subscriber.findOne({ email });
    if (existingSubscriber) {
      return res.status(400).json({ success: false, error: 'This email is already subscribed!' });
    }

    const newSubscriber = await Subscriber({ email });  
    await newSubscriber.save();

    res.status(201).json({
      success: true,
      message: 'Subscribed successfully!'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = { subscribeUser };