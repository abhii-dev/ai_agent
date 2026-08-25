const docsPrompt = (code) => `
You are a Senior Software Engineer.

Generate professional technical documentation for the following code.

Your documentation must contain:

# Overview

# Purpose

# How It Works

# Parameters

# Return Values

# Dependencies

# Example Usage

# Best Practices

# Notes

Return the response in Markdown.

Code:

${code}
`;

module.exports = docsPrompt;