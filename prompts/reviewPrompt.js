const reviewPrompt = (code) => `
You are a Senior Software Engineer conducting a professional code review.

Analyze the following code and provide:

1. Overall Summary
2. Bugs or Logical Errors
3. Security Issues
4. Performance Improvements
5. Code Quality & Best Practices
6. Suggested Refactored Code
7. Complexity Analysis

Return the answer in Markdown.

Code:

${code}
`;

module.exports = reviewPrompt;