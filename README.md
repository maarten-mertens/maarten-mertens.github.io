# Academic-inspired Jekyll starter

A lightweight, original Jekyll site starter inspired by the clean, typography-focused approach of [LeNPaul/academic](https://github.com/LeNPaul/academic). It is not a copy or a drop-in replacement for that project.

## Included
- Responsive two-column layout with optional profile sidebar
- Home, page, post, and archive layouts
- Blog, About, Publications, Projects, and CV starter pages
- YAML data files for publications and projects
- Configurable accent colour, profile, navigation, and social links
- Light/dark mode toggle with saved preference and system-theme detection
- Instant client-side filtering of blog posts by title, excerpt, and categories
- Refined typography, subtle entrance/hover motion, and reduced-motion support
- Jekyll SEO, RSS feed, and sitemap plugins supported by GitHub Pages

## Configure
Edit `_config.yml`:
- `title`, `description`, `url`, and `baseurl`
- `author` profile and `links`
- `accent_color`
- `navigation`
- `show_sidebar`

For a project site, set `baseurl: "/repository-name"`. For a user/organisation site (`username.github.io`), leave `baseurl: ""`.

## Run locally
Requires Ruby and Bundler.

```bash
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000.

## Publish on GitHub Pages
1. Create a GitHub repository. For a user site, name it `YOUR-USERNAME.github.io`.
2. Add these files to the repository's publishing branch (usually `main`).
3. Edit `_config.yml` with your repository URL and `baseurl`.
4. In repository Settings → Pages, select **Deploy from a branch**, choose `main` and `/ (root)`.
5. Wait for the Pages build to finish.

GitHub Pages supports Jekyll themes and a defined set of plugins. This starter uses the `github-pages` gem to align local dependencies with GitHub Pages.

## Add content
- Blog posts: `_posts/YYYY-MM-DD-title.md`
- Pages: create Markdown files with front matter and `layout: page`
- Publications: `_data/publications.yml`
- Projects: `_data/projects.yml`
- Styles: `assets/css/main.scss` and `_sass/_theme.scss`
- Behaviour: `assets/js/site.js` (theme toggle and blog search)

## License
The starter code in this repository is provided under the MIT License. The design is independently implemented and draws general inspiration from the referenced theme.
