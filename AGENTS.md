# AGENTS.md — Maintenance & Engineering Guidelines

Project: **Muhammad Saddam Heykal Bustomy — Portfolio**  
Stack: **Astro 4.x (Static), TypeScript, Raw CSS with Surface Tokens, Zero JS Framework**  
Design: **Brutalist Engineering Journal (Strict Dark Mode)**  
I18n: **Bilingual (EN: `/`, ID: `/id/`)**

---

## 1. Fast Reference for Agents

Skill file: `.agent/skills/portfolio-maintenance/SKILL.md` (or `~/.claude/skills/portfolio-maintenance/SKILL.md`).

When asked to update achievements, experiences, case studies, or design changes:
1. **Never hardcode text in `.astro` components**. All copy lives in `src/data/`:
   - `src/data/shared.ts` (structured metadata, IDs, links, metrics, tags)
   - `src/data/en.ts` (English text & highlights)
   - `src/data/id.ts` (Indonesian text & highlights)
2. **Bilingual Parity**: Always update both `en.ts` and `id.ts` when adding or modifying text.
3. **Strict Design Tokens**: Use `var(--bg)`, `var(--fg)`, `var(--fg-muted)`, `var(--line)` scoped under `[data-surface="dark|mid|deep"]`. Never use raw hex colors in components.
4. **Interactive Buttons**: Standardize on `.btn.btn-solid` or `.btn.btn-outline`.
5. **Quality Gate**:
   - `npm run check` (TypeScript check)
   - `npm run build` (Static Astro build)
   - Check mobile responsive (360px) for zero horizontal overflow.
