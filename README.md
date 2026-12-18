# Syed Kayes Mahmud | Portfolio

Personal portfolio website showcasing my experience, projects, education and contact details.

**Live site:** [kayess.vercel.app](https://kayess.vercel.app/)

## About

I recently completed my BSc in Statistics and Data Science at Jahangirnagar University. This site presents my leadership experience, academic project work and background for recruiters.

## Features

- Responsive one-page design with light and dark mode support
- Sections for experience, projects, education, strengths and contact
- Chart of team and event sizes I have led
- Contact form that sends messages to my email
- All content kept in one data file, so updates take minutes

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- Node.js API route for the contact form
- [Resend](https://resend.com/) for email delivery
- [Vercel](https://vercel.com/) for hosting

## Project Structure

```
├── app/
│   ├── api/contact/route.js   # Contact form backend
│   ├── globals.css            # Styles
│   ├── layout.js              # Page layout and fonts
│   └── page.js                # Home page
├── components/
│   ├── ContactForm.js         # Contact form (client component)
│   └── Entries.js             # Renders experience, projects, education
├── data/
│   └── content.js             # All portfolio content
├── public/
│   └── photo.jpg              # Profile photo
├── .env.example               # Environment variable template
└── package.json
```


## Contact

- Email: syedkayesmahmud@gmail.com
- LinkedIn: [linkedin.com/in/syed-kayes-mahmud](https://linkedin.com/in/syed-kayes-mahmud)
- Location: Savar, Dhaka, Bangladesh