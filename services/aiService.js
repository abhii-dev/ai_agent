const { chatWithMistral } = require("./mistralService");
const reviewPrompt = require("../prompts/reviewPrompt");
const explainPrompt = require("../prompts/explainPrompt");
const testPrompt = require("../prompts/testPrompt");
const docsPrompt = require("../prompts/docsPrompt");
const commitPrompt = require("../prompts/commitPrompt");

const reviewCode = async (code) => {
  const messages = [
    {
      role: "system",
      content:
        "You are a Senior Software Engineer performing professional code reviews.",
    },
    {
      role: "user",
      content: reviewPrompt(code),
    },
  ];

  return await chatWithMistral(messages);
};

const explainCode = async (code) => {

    const messages = [
        {
            role: "system",
            content:
                "You are an expert software engineer who teaches code clearly."
        },
        {
            role: "user",
            content: explainPrompt(code)
        }
    ];

    return await chatWithMistral(messages);

};

const generateTests = async (code) => {

    const messages = [
        {
            role: "system",
            content:
                "You are a Senior Software Development Engineer in Test specializing in Jest."
        },
        {
            role: "user",
            content: testPrompt(code)
        }
    ];

    return await chatWithMistral(messages);

};


const generateDocs = async (code) => {

    const messages = [
        {
            role: "system",
            content: "You are a technical documentation expert."
        },
        {
            role: "user",
            content: docsPrompt(code)
        }
    ];

    return await chatWithMistral(messages);

};


const generateCommitMessage = async (code) => {

    const messages = [
        {
            role: "system",
            content:
                "You are an expert Git contributor who writes excellent commit messages."
        },
        {
            role: "user",
            content: commitPrompt(code)
        }
    ];

    return await chatWithMistral(messages);

};


module.exports = {
  reviewCode, explainCode, generateTests, generateDocs, generateCommitMessage
};