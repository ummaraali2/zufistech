# zufistech.com

Static marketing site for Zufis Technologies LLC. No build step, no
dependencies, no framework. Open `index.html` in a browser and it works.

```
index.html        Home
services.html     What we do (four practice areas, anchored)
about.html        Company, how we work, careers note
contact.html      Contact details and enquiry form
privacy.html      Privacy notice
404.html          Not found
CNAME             Custom domain for GitHub Pages
.nojekyll         Stops GitHub running Jekyll over the files
robots.txt
sitemap.xml
assets/css/site.css
assets/js/site.js
assets/img/mark.svg
```

## Deploying to GitHub Pages

1. Create a repository and push these files to `main` with `index.html` at the
   repository root. The repo must be public unless you have a paid plan.
2. Settings → Pages → Source: *Deploy from a branch* → `main` → `/ (root)`.
3. In the Custom domain field, enter `zufistech.com`.
4. In Namecheap → Advanced DNS, delete the parking CNAME on `www` and the URL
   redirect on `@`, then add:

   | Type  | Host | Value                 |
   |-------|------|-----------------------|
   | A     | @    | 185.199.108.153       |
   | A     | @    | 185.199.109.153       |
   | A     | @    | 185.199.110.153       |
   | A     | @    | 185.199.111.153       |
   | CNAME | www  | USERNAME.github.io.   |

   Replace `USERNAME` with the GitHub account or organisation name. Keep the
   trailing dot.

5. Leave the SPF `TXT` record and the `_dmarc` record alone. Those are email.
   Do not change the nameservers: email forwarding only works on Namecheap DNS.
6. Once the DNS check passes, tick **Enforce HTTPS**.

## Activating the contact form

The form in `contact.html` posts to Formspree and is inert until you connect
it.

1. Create a free account at formspree.io.
2. Add a new form and set its notification address to `contact@zufistech.com`.
3. Replace `YOUR_FORM_ID` in the form's `action` attribute with the id it gives
   you.

A honeypot field named `_gotcha` is already in place; Formspree drops anything
that fills it in. The `mailto:` addresses work whether or not the form is live.

## Things to change before launch

- `privacy.html` names GitHub Pages, Google Fonts and a form service as
  processors. If you host elsewhere or add analytics later, update that page.
- `about.html` says the company is not hiring. Change that when it is.
- The registered office in `contact.html` and `privacy.html` says "Vermont,
  United States" only. Add the street address once the LLC filing is complete,
  if you want it public.
- The hero claims nothing about clients, certifications or headcount. Keep it
  that way until those exist.

## Editing

Each page carries its own copy of the header and footer, which is the cost of
having no build step. If you change a navigation link, change it in all six
HTML files. Search for `nav__list` to find them.

Design tokens (colour, type scale, spacing) are at the top of
`assets/css/site.css` under `:root`. Changing a brand colour there changes it
everywhere.

`assets/js/site.js` is progressive enhancement only: the mobile menu, the
sticky-header border, the pointer parallax on the hero panes, and the footer
year. Every page is readable and navigable without it.

## Accessibility and performance notes

- Single web font family, loaded with `display=swap`.
- No images other than one inline SVG mark, so there is nothing to lazy-load.
- Skip link, visible focus rings, labelled form fields, `aria-current` on the
  active nav item.
- `prefers-reduced-motion` disables the parallax and smooth scrolling.

## Careers page

`careers.html` lists two roles and an open application, each anchored so you
can link to one directly:

- `careers.html#software-engineer`
- `careers.html#regulatory-consultant`
- `careers.html#open-application`
- `careers.html#apply` jumps to the form

### Before this page goes live

1. **Hourly rates are set** at `$27 an hour` (Software Engineer) and
   `$25 an hour` (Regulatory Consultant I), stated as single figures rather
   than ranges. Several US states require a good-faith rate on any posting
   open to their residents, and a remote-US posting is open to all of them,
   so the published figure has to be the one you will actually pay. Vermont's
   minimum wage is $14.91 an hour from 1 January 2027; both rates clear it,
   but the employee's own state minimum applies if they work outside Vermont.
   Both roles are set to part time at 20 hours a week; if that changes, the
   hours appear in three places on `careers.html` (the section intro, each
   role's `Type` row, and a paragraph in each role body) and once on
   `about.html`.
2. **Confirm both roles are real.** Posting a role you cannot fund costs more
   in reputation than the hire was worth. If one is aspirational, delete it
   and leave the open application.
3. **Connect the form.** Go to web3forms.com, enter `careers@zufistech.com`,
   and paste the access key it emails you over
   `YOUR_WEB3FORMS_ACCESS_KEY` in the hidden input.
4. **Decide the paid-exercise rate.** The hiring process section promises a
   three-hour exercise paid at your standard rate. Either honour that or edit
   the step.

### Removing a role

Delete its `<article class="role">` block, its entry in the form's `Role`
`<select>`, and its line in `sitemap.xml` if you added one.

### Applicant data

The form deliberately collects links rather than file uploads. That keeps you
off a paid form tier, avoids storing CVs, and limits what you have to delete
later. `privacy.html` describes exactly this arrangement, so if you switch to
accepting uploads, update that page too.

The consent checkbox is what makes the twelve-month retention lawful. Do not
remove it without changing the retention wording in `privacy.html`.
