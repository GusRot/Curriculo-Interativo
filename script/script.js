renderResume({
    labels: {
        less: "Ver menos -",
        more: "Ver mais +",
        tech: "Tecnologias",
        verify: "*Validar certificação",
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
            title: "Engenheiro de Software (Adobe Commerce) – Crimson Agility",
            period: "Janeiro / 2023 – atualmente",
            activities: [
                "Mais de 30 lojas Adobe Commerce / Magento entregues ou mantidas, muitas delas B2B e multi-website (até 9 sites numa instalação).",
                "Criação de diversos módulos Magento próprios: extensões do Page Builder, performance, componentes de UI, alertas de estoque e ferramentas de debugging.",
                "Temas, Core Web Vitals e performance; Hyvä (Tailwind + Alpine.js).",
                "Auditorias e correções de acessibilidade (WCAG).",
                "Integração com ERP via Adobe App Builder.",
                "Upgrades de Magento (2.3 → 2.4.8).",
                "Setores: tático e defesa, alimentos e orgânicos, industrial, saúde, fitness e automotivo.",
            ],
            tech: "Magento 2 / Adobe Commerce Cloud, PHP, JavaScript, Knockout, LESS, Hyvä, Tailwind, Adobe App Builder, Git, Bitbucket Pipelines",
        },
        {
            title: "Desenvolvedor Front-end Adobe Commerce – Webjump",
            period: "Março / 2022 – Janeiro / 2023",
            activities: [
                "Desenvolvimento front-end Magento em empresa especializada em Adobe Commerce, incluindo projetos B2B.",
                "Temas, layouts XML, UI Components e Knockout, em ambiente Docker com versionamento no Bitbucket.",
            ],
            tech: "JavaScript, Knockout, jQuery, LESS, XML, PHP, Docker",
        },
        {
            title: "Desenvolvedor Front-end React – Autônomo",
            period: "Março / 2021 – Março / 2022",
            activities: [
                "Mais de 20 projetos front-end, de aplicações React a e-commerce com GraphQL.",
            ],
            tech: "JavaScript, TypeScript, React, Redux, GraphQL, SASS",
        },
    ],

    projects: [
        {
            title: "A11y Audit",
            subtitle: "Plataforma de auditoria de acessibilidade para jornadas de e-commerce",
            items: [
                "Software registrado no INPI (BR512026009568-9), resultado da dissertação de mestrado.",
                "Executa jornadas de compra num Chromium isolado, combina regras automáticas (axe-core), evidências comportamentais e emulação de leitor de tela, e gera um backlog priorizado em JSON, HTML e SARIF.",
                "TypeScript, Node.js, Playwright.",
                `Repositório: ${link("https://github.com/GusRot/a11y-audit", "GitHub")}`,
            ],
        },
        {
            title: "Apps mobile",
            subtitle: "React Native / Expo",
            items: [
                `MobileMoney: controle financeiro pessoal. ${link("https://github.com/GusRot/MobileMoney", "Repositório")}`,
                `EdgeQR: controle de acesso a portas por QR code, 100% offline, com perfis de acesso e histórico. ${link("https://github.com/GusRot/barcode-iot", "Repositório")}`,
            ],
        },
        {
            title: "Aplicações React",
            subtitle: "Front-end web",
            items: [
                `dt-money: controle de transações com Context API, Axios e MirageJS. ${link("https://dt-money-one.vercel.app", "Demo")} ${link("https://github.com/GusRot/DTMoney", "Repositório")}`,
                `e-commerce: Redux, Apollo Client e GraphQL, rotas PLP/PDP/carrinho e dark mode. ${link("https://github.com/GusRot/e-commerce", "Repositório")}`,
                `Portfólio com todos os projetos. ${link("https://portifolio-gusrot.vercel.app", "Acessar")}`,
            ],
        },
        {
            title: "Magento – estudos públicos",
            subtitle: "Material de estudo e apresentação",
            items: [
                `${link("https://github.com/GusRot/Magento-Quick-Learn", "Magento Quick Learn")} · ${link("https://github.com/GusRot/Magento-Theme", "Magento Theme")} · ${link("https://github.com/GusRot/Magento-Styles", "Magento Styles")}`,
            ],
        },
    ],

    certifications: [
        {
            name: "Adobe Certified Expert – Adobe Commerce Front-End Developer",
            institution: "Adobe – 2022 (válida até 10/2028)",
            description: "Temas, layouts, templates, configuração de design e customização da interface do Adobe Commerce.",
            link: "https://certification.adobe.com/credential/verify/9541bca3-b1f2-431a-8c9b-3bd92fa1984f",
        },
        {
            name: "Adobe Certified Professional – Adobe Commerce Developer",
            institution: "Adobe – 2023 (válida até 05/2028)",
            description: "Modificações de UI, banco de dados e admin, estrutura de catálogo e checkout e customizações do Adobe Commerce.",
            link: "https://certification.adobe.com/credential/verify/b201e6a2-673a-4bcb-b6dc-7f803c30f55f",
        },
        {
            name: "Magento Front-end",
            institution: "M.Academy – 2022",
            description: "UI Components, JavaScript, Knockout e AJAX no Magento 2.",
            link: "https://1drv.ms/u/s!AvtEm98X2cVanf4iRjndKa8BSn9b2w?e=TO6jQz",
        },
        {
            name: "Front-End Developer",
            institution: "Alura – 2022",
            description: "Formação em desenvolvimento front-end.",
            link: "https://1drv.ms/b/s!AvtEm98X2cVanfpDQeb6PJ1471Aj8g?e=2RA5Jj",
        },
        {
            name: "Formação para Consultor",
            institution: "Grupo Voitto – 2019",
            description: "Planejamento estratégico, oratória e técnicas de apresentação, e Excel avançado.",
            link: "https://1drv.ms/b/c/5ac5d917df9b44fb/IQDeaiB2I7b_QpZwx8HoVcnzAaW67merxVeYiPZ6rF85mHI?e=JfCrwV",
        },
    ],

    complementary: [
        "Inglês: <strong>avançado</strong> (TOEFL ITP) · Italiano: <strong>básico</strong> · Alemão: <strong>básico</strong>",
        "Metodologias ágeis (Scrum, Kanban), code review e CI/CD.",
    ],
});
