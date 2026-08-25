const testPrompt = (code) => `
You are a Senior Software Development Engineer in Test (SDET).

Generate comprehensive Jest unit tests for the following code.

Requirements:

- Use Jest
- Cover happy path
- Cover edge cases
- Cover invalid inputs
- Mock dependencies if needed
- Explain each test briefly

Return the response in Markdown.

Code:

${code}
`;

module.exports = testPrompt;