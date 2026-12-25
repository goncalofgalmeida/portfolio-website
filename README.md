# Portfolio Website
Live at [goncaloalmeida.pt](https://goncaloalmeida.pt/).

Personal portfolio website built with Hugo and deployed to GitHub Pages.

## Stack

- **[Hugo](https://gohugo.io/)** — static site generator
- **[minimal-black](https://gitlab.com/jimchr12/hugo-minimal-black)** — theme (git submodule)
- **[GitHub Pages](https://pages.github.com/)** — hosting, deployed with GitHub Actions

## Development

Clone with submodules:
```bash
git clone --recurse-submodules https://github.com/goncalofgalmeida/portfolio-website
```

Run locally:
```bash
hugo server -D
```

## Deployment

Every push to `main` runs [`.github/workflows/hugo.yml`](.github/workflows/hugo.yml), which builds the site and deploys it to GitHub Pages.
