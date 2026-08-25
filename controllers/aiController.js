const Chat = require("../models/Chat");
const { chatWithMistral } = require("../services/mistralService");
const reviewPrompt = require("../prompts/reviewPrompt");

exports.chat = async (req, res) => {
  try {
    const { message, chatId } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    let chat;

    if (chatId) {
      chat = await Chat.findById(chatId);
    }

    if (!chat) {
      chat = await Chat.create({
        user: req.user._id,
        messages: [],
      });
    }

    chat.messages.push({
      role: "user",
      content: message,
    });

    const aiReply = await chatWithMistral(chat.messages);

    chat.messages.push({
      role: "assistant",
      content: aiReply,
    });

    await chat.save();

    res.json({
      success: true,
      chatId: chat._id,
      reply: aiReply,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const aiService = require("../services/aiService");

exports.reviewCode = async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: "Code is required",
      });
    }

    const review = await aiService.reviewCode(code);

    res.json({
      success: true,
      review,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.explainCode = async (req, res) => {

    try {

        const { code } = req.body;

        if (!code) {
            return res.status(400).json({
                success: false,
                message: "Code is required"
            });
        }

        const explanation = await aiService.explainCode(code);

        res.json({
            success: true,
            explanation
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


exports.generateTests = async (req, res) => {

    try {

        const { code } = req.body;

        if (!code) {

            return res.status(400).json({
                success: false,
                message: "Code is required"
            });

        }

        const tests = await aiService.generateTests(code);

        res.status(200).json({
            success: true,
            tests
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


exports.generateDocs = async (req, res) => {

    try {

        const { code } = req.body;

        if (!code) {
            return res.status(400).json({
                success: false,
                message: "Code is required"
            });
        }

        const documentation = await aiService.generateDocs(code);

        res.status(200).json({
            success: true,
            documentation
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


exports.generateCommitMessage = async (req, res) => {

    try {

        const { code } = req.body;

        if (!code) {

            return res.status(400).json({
                success: false,
                message: "Code is required"
            });

        }

        const commit = await aiService.generateCommitMessage(code);

        res.json({
            success: true,
            commit
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};