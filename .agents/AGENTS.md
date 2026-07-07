# Portfolio Resume Synchronization Rule

Whenever `src/assets/resume/resume.pdf` is replaced with a newer version, you must reanalyze the resume and automatically update `src/data/portfolioData.ts`.

Follow these strict guidelines during synchronization:
- Update only the fields that have changed.
- Do not overwrite existing information with empty values.
- Keep all project links, certificate links, and contact information synchronized with the resume whenever they are available.
- If a new project or certification appears in the resume, automatically add it to the portfolio.
- If something cannot be extracted from the resume, report it instead of guessing.
