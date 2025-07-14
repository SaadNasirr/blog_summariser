# Blog Summariser
An elegant and beginner-friendly web app that summarizes long blog articles using either a keyword-based technique or (in future) AI-powered summarization. Built with **HTML**, **CSS**, and **JavaScript**.

## Features

- Paste any blog or article into the input area
- Choose between:
  - **Manual summarization** using keyword scoring
  - **AI summarization** (coming soon with OpenAI API)
- Responsive and creative UI with a modern glassmorphism design
- “Clear Summary” button to reset the form
  
## How It Works

- The app splits the blog into sentences.
- Each sentence is scored based on the occurrence of key topic words.
- The top 3 highest-scoring sentences are returned as a summary.
- An **AI summarization** option is included for future upgrades using GPT models.

## Live Demo

[Click here to view the app on Vercel](https://blog-summariser-omega.vercel.app/) 
[GitHub Repository](https://github.com/SaadNasirr/blog_summariser)

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla)
- OpenAI API (planned)
- Vercel (deployment)

## Future Improvements

- Integrate OpenAI GPT-3.5 Turbo API for real AI-powered summaries
- Save summaries to local storage or backend
- Add dark mode toggle
- Let users download or copy summaries

## License

This project is part of a learning internship and is open for educational purposes.

## Special Thanks
Internship program for the opportunity to build this.

