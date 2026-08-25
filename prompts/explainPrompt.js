const explainPrompt = (code) => `
You are a Senior Software Engineer and Technical Mentor.

Explain the following code in detail so that a junior developer can understand it.

Your response must contain these sections:

## 1. Overall Purpose
Explain what the code is trying to achieve.

## 2. Code Walkthrough
Explain the code block by block or line by line.

## 3. Key Concepts
Mention important concepts, frameworks, libraries, or design patterns used.

## 4. Time Complexity
Analyze the algorithm's time complexity.

## 5. Space Complexity
Analyze the memory usage.

## 6. Best Practices
Mention what is done well.

## 7. Possible Improvements
Suggest improvements if applicable.

Return the response in Markdown.

Code:

${code}
`;

module.exports = explainPrompt;