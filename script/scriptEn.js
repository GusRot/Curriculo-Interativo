renderResume({
    labels: {
        less: "View less -",
        more: "View more +",
        tech: "Tech",
        verify: "*Verify credential",
    },

    contacts: [
        { symbol: "✉", text: "gustavo.rotta@hotmail.com", href: "mailto:gustavo.rotta@hotmail.com" },
        { icon: "linkedin-plain", text: "LinkedIn", href: "https://www.linkedin.com/in/gustavo-rotta-6447b0163/" },
        { icon: "github-original", text: "GitHub", href: "https://github.com/GusRot" },
    ],

    skills: [
        { name: "Magento 2", icon: "magento-original" },
        { name: "PHP", icon: "php-plain" },
        { name: "JavaScript", icon: "javascript-plain" },
        { name: "TypeScript", icon: "typescript-plain" },
        { name: "React / RN", icon: "react-original" },
        { name: "Next.js", icon: "nextjs-plain" },
        { name: "Node.js", icon: "nodejs-plain" },
        { name: "LESS", icon: "less-plain-wordmark" },
        { name: "Tailwind", icon: "tailwindcss-original" },
        { name: "Git", icon: "git-plain" },
    ],

    experience: [
        {
            title: "Software Engineer (Adobe Commerce) – Crimson Agility",
            period: "January / 2023 – present",
            activities: [
                "Built or maintained 30+ Adobe Commerce / Magento stores, many of them B2B and multi-website (up to 9 sites on one install).",
                "Created several custom Magento modules: Page Builder extensions, performance, UI components, stock alerts and debugging tools.",
                "Theming, Core Web Vitals and performance; Hyvä (Tailwind + Alpine.js).",
                "Accessibility audits and remediation (WCAG).",
                "ERP integration with Adobe App Builder.",
                "Magento upgrades (2.3 → 2.4.8).",
                "Industries: tactical & defense, food & organic, industrial, health, fitness and automotive.",
            ],
            tech: "Magento 2 / Adobe Commerce Cloud, PHP, JavaScript, Knockout, LESS, Hyvä, Tailwind, Adobe App Builder, Git, Bitbucket Pipelines",
        },
        {
            title: "Adobe Commerce Front-end Developer – Webjump",
            period: "March / 2022 – January / 2023",
            activities: [
                "Magento front-end development at an Adobe Commerce agency, including B2B projects.",
                "Themes, XML layouts, UI Components and Knockout, in a Docker environment with Bitbucket version control.",
            ],
            tech: "JavaScript, Knockout, jQuery, LESS, XML, PHP, Docker",
        },
        {
            title: "React Front-end Developer – Freelance",
            period: "March / 2021 – March / 2022",
            activities: [
                "20+ front-end projects, from React applications to a GraphQL-powered e-commerce.",
            ],
            tech: "JavaScript, TypeScript, React, Redux, GraphQL, SASS",
        },
    ],

    projects: [
        {
            title: "A11y Audit",
            subtitle: "Accessibility audit platform for e-commerce journeys",
            items: [
                "Software registered with INPI, the Brazilian IP office (BR512026009568-9), born from my master's dissertation.",
                "Runs shopping journeys in an isolated Chromium, combines automated rules (axe-core), behavioral evidence and screen reader emulation, and outputs a prioritized backlog as JSON, HTML and SARIF.",
                "TypeScript, Node.js, Playwright.",
                `Repository: ${link("https://github.com/GusRot/a11y-audit", "GitHub")}`,
            ],
        },
        {
            title: "Mobile apps",
            subtitle: "React Native / Expo",
            items: [
                `MobileMoney: personal finance tracker. ${link("https://github.com/GusRot/MobileMoney", "Repository")}`,
                `EdgeQR: fully offline QR code door access control, with access roles and history. ${link("https://github.com/GusRot/barcode-iot", "Repository")}`,
            ],
        },
        {
            title: "React applications",
            subtitle: "Web front-end",
            items: [
                `dt-money: transaction tracker with Context API, Axios and MirageJS. ${link("https://dt-money-one.vercel.app", "Demo")} ${link("https://github.com/GusRot/DTMoney", "Repository")}`,
                `e-commerce: Redux, Apollo Client and GraphQL, PLP/PDP/cart routes and dark mode. ${link("https://github.com/GusRot/e-commerce", "Repository")}`,
                `Portfolio with all projects. ${link("https://portifolio-gusrot.vercel.app", "Open")}`,
            ],
        },
        {
            title: "Magento – public studies",
            subtitle: "Study and presentation material",
            items: [
                `${link("https://github.com/GusRot/Magento-Quick-Learn", "Magento Quick Learn")} · ${link("https://github.com/GusRot/Magento-Theme", "Magento Theme")} · ${link("https://github.com/GusRot/Magento-Styles", "Magento Styles")}`,
            ],
        },
    ],

    certifications: [
        {
            name: "Adobe Certified Expert – Adobe Commerce Front-End Developer",
            institution: "Adobe – 2022 (valid until 10/2028)",
            description: "Adobe Commerce theming, layouts, templates, design configuration and UI customization.",
            link: "https://certification.adobe.com/credential/verify/9541bca3-b1f2-431a-8c9b-3bd92fa1984f",
        },
        {
            name: "Adobe Certified Professional – Adobe Commerce Developer",
            institution: "Adobe – 2023 (valid until 05/2028)",
            description: "UI, database and admin modifications, catalog and checkout structure, and Adobe Commerce customizations.",
            link: "https://certification.adobe.com/credential/verify/b201e6a2-673a-4bcb-b6dc-7f803c30f55f",
        },
        {
            name: "Magento Front-end",
            institution: "M.Academy – 2022",
            description: "UI Components, JavaScript, Knockout and AJAX in Magento 2.",
            link: "https://1drv.ms/u/s!AvtEm98X2cVanf4iRjndKa8BSn9b2w?e=TO6jQz",
        },
        {
            name: "Front-End Developer",
            institution: "Alura – 2022",
            description: "Front-end development program.",
            link: "https://1drv.ms/b/s!AvtEm98X2cVanfpDQeb6PJ1471Aj8g?e=2RA5Jj",
        },
        {
            name: "Consultant Training Program",
            institution: "Grupo Voitto – 2019",
            description: "Strategic planning, public speaking and presentation techniques, and advanced Excel.",
            link: "https://1drv.ms/b/c/5ac5d917df9b44fb/IQDeaiB2I7b_QpZwx8HoVcnzAaW67merxVeYiPZ6rF85mHI?e=JfCrwV",
        },
    ],

    complementary: [
        "English: <strong>advanced</strong> (TOEFL ITP) · Italian: <strong>basic</strong> · German: <strong>basic</strong>",
        "Agile methodologies (Scrum, Kanban), code review and CI/CD.",
    ],
});
