const axios = require("axios");

const chatWithMistral = async (messages) => {
  try {
    const response = await axios.post(
      "https://api.mistral.ai/v1/chat/completions",
      {
        model: "mistral-small-latest",
        messages,
        temperature: 0.7,
      },
      {
        timeout: 60000,
        headers: {
          Authorization: `Bearer ${process.env.MISTRAL_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.choices[0].message.content;

  }catch (error) {

    console.log("========== MISTRAL ERROR ==========");

    if (error.response) {
        console.log(error.response.status);
        console.log(error.response.data);
    } else {
        console.log(error.message);
    }

    throw error;
}
};

module.exports = { chatWithMistral };