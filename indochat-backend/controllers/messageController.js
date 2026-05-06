const Message = require('../models/Message');

const getMessages = async (req, res) => {
  try {
    const { userId } = req.params; // The other user's ID
    const currentUserId = req.user.userId;

    const messages = await Message.find({
      $or: [
        { senderId: currentUserId, receiverId: userId },
        { senderId: userId, receiverId: currentUserId }
      ]
    }).sort({ createdAt: 1 });

    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const saveMessage = async (req, res) => {
  try {
    const { receiverId, encryptedMessage, encryptedKey } = req.body;
    const senderId = req.user.userId;

    const newMessage = new Message({
      senderId,
      receiverId,
      encryptedMessage,
      encryptedKey
    });

    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getMessages, saveMessage };
