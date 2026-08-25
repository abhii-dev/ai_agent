const commitPrompt = (code) => `
You are an experienced software engineer.

Generate a professional Git commit message for the following code.

Return:

1. Conventional Commit Title
2. Short Description
3. Bullet list of changes

Example:

feat(auth): implement JWT authentication

- Added login endpoint
- Added JWT generation
- Added password hashing

Code:

${code}
`;

module.exports = commitPrompt;