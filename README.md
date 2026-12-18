# Nishant Khatiwada — Developer Portfolio

A modern, responsive personal portfolio showcasing my journey as a **Full-Stack Developer**, including my projects, technical skills, education, and experience.

Built with React, Vite, and Tailwind CSS, with a focus on clean design, smooth interactions, performance, and accessibility.

## 🌐 Live Portfolio

**[https://portfolio-pi-eight-j5slu1ej9d.vercel.app/](https://portfolio-pi-eight-j5slu1ej9d.vercel.app/)**

## 👨‍💻 About Me

Hi, I'm **Nishant Khatiwada**, a Full-Stack Developer passionate about building modern, responsive, and user-friendly web applications.

I enjoy solving problems, exploring new technologies, and turning ideas into practical digital experiences.

I'm continuously improving my development skills and looking for opportunities to contribute to real-world software projects.

## ✨ Features

- Responsive design for desktop, tablet, and mobile.
- Modern and minimal user interface.
- Light and dark theme support.
- Projects showcase with live demos and source code links.
- Technical skills and education sections.
- Resume download functionality.
- Contact form for professional inquiries.
- Smooth animations and interactive elements.
- Fast loading and optimized performance.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| Tailwind CSS v4 | Styling and responsive design |
| HTML5 | Page structure |
| CSS3 | Custom styling and animations |
| Git & GitHub | Version control |

## 📁 Project Structure

```text
portfolio/
├── public/
│   ├── favicon.png
│   ├── resume.pdf
│   └── projects/
│       └── project-images
│
├── src/
│   ├── components/
│   ├── data.js
│   ├── index.css
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js (LTS version recommended)
- npm
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd portfolio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

### 5. Build for production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## ⚙️ Customization

The portfolio content is managed through:

```text
src/data.js
```

You can update:

- Personal introduction and headline.
- Projects and descriptions.
- Technical skills.
- Education and experience.
- LinkedIn and other social links.
- Live project demos and GitHub repositories.

### Add Project Images

1. Place your project screenshot inside:

```text
public/projects/
```

2. Update the corresponding project object in `src/data.js`:

```javascript
{
  image: "/projects/my-project.png"
}
```

For the best appearance, use screenshots with a 16:10 aspect ratio.

### Add Your Resume

Place your resume PDF inside:

```text
public/resume.pdf
```

The resume download buttons will use this file.

### Configure Contact Form

The contact form supports two approaches:

- **Email:** Leave `formEndpoint` empty to open the visitor's default email application.
- **Formspree:** Create a form at [Formspree](https://formspree.io/) and add its endpoint to `formEndpoint` in `src/data.js`.

### Customize Colors and Fonts

Edit:

```text
src/index.css
```

Modify the CSS variables inside `:root` and `.dark` to customize the light and dark themes.

## 🌍 Deployment

This portfolio can be deployed for free using **Vercel**.

### Deploy with Vercel

1. Push the project to a GitHub repository.
2. Visit [Vercel](https://vercel.com/).
3. Sign in and select **Add New → Project**.
4. Import your GitHub repository.
5. Configure the following settings:

| Setting | Value |
|---|---|
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

6. Click **Deploy**.

Your portfolio will be live once the deployment finishes.

Future changes pushed to your connected GitHub repository will automatically trigger new deployments.

## 📬 Connect With Me

- **GitHub:** [https://github.com/Nishant090](https://github.com/)
- **Portfolio:** [https://portfolio-pi-eight-j5slu1ej9d.vercel.app/](https://portfolio-pi-eight-j5slu1ej9d.vercel.app/)
- **Email:** nishantkhatiwada6@gmail.com

## 📄 License

This project is open source and available under the MIT License.

---

**Designed and developed by Nishant Khatiwada.**

*Building, learning, and improving — one project at a time.*