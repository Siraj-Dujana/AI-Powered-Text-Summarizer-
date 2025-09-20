# AI-Powered Text Summarizer

An AI-based text summarization tool that uses Hugging Face's `facebook/bart-large-cnn` model to generate concise and meaningful summaries of input text.

## Features
- Takes long-form text input from the user.
- Sends a request to Hugging Face's AI model to summarize the text.
- Returns and displays a shortened version of the text.
- Helps in quickly understanding large paragraphs.

## How to Use
1. Enter a paragraph in the text input field.
2. Click the **Summarize** button.
3. The summarized text will be displayed below.

## Installation & Setup
1. Clone this repository:
   ```sh
   git clone https://github.com/yourusername/text-summarizer.git
   ```
2. Open `index.html` in a browser.
3. Ensure you have an active Hugging Face API key.

## API Integration
The summarization process is handled by Hugging Face’s API:
```js
async function query(data) {
    const response = await fetch(
        "https://api-inference.huggingface.co/models/facebook/bart-large-cnn",
        {
            headers: {
                Authorization: "Bearer YOUR_HUGGINGFACE_API_KEY",
                "Content-Type": "application/json",
            },
            method: "POST",
            body: JSON.stringify(data),
        }
    );
    const result = await response.json();
    return result;
}
```
Replace `"YOUR_HUGGINGFACE_API_KEY"` with your actual API key from Hugging Face.

## Technologies Used
- **JavaScript** – Handles API requests and DOM manipulation.
- **HTML & CSS** – Frontend for user input and displaying results.
- **Hugging Face API** – AI-powered summarization.

## Example Input
```
A computer is an advanced electronic device that processes data and performs various tasks...
```
## Example Output
```
A computer is an advanced electronic device that processes data and performs various tasks based on software instructions.
```

## License
This project is open-source and available under the MIT License.
