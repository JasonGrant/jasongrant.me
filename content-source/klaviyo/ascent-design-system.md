---
title: "The Ascent Design System"
result: "By July 2023, two years in, Ascent had replaced 81% of about 2,700 legacy form components at Klaviyo. It missed its bigger goal: 90% of all work built with the system by the end of 2022."
why: "Years of growth had left debt in tech, usability and consistency. You could tell who had designed each part of the app."
part: "I was its founding product manager, designer and architect. I hired the two teams behind it from zero and built the documentation site myself."
company: "Klaviyo"
period: "July 2021 to January 2025"
---

## The problem

In 2021 the product ran on two front-end frameworks, with no QA environment and no versioning. The old Figma kit didn’t match the React components, so engineers overrode components to match designs. Another 93 legacy pages still had to be rebuilt in React.

The code was the smaller problem. Product teams feared that design system changes would move their metrics, so they didn’t want their areas modernized. I ran a listening tour, came back with 84 findings, and took the assessment and the strategy to the CEO. The work ahead was changing how an organization builds, with a component library inside it.

## What I decided

**Form elements first.** Buttons, inputs and selects were inconsistent in both design and engineering. Starting there meant a slower visible win.

**Finish the conversion before the redesign.** My team took on 54 of the roughly 90 legacy pages, in product areas no design team owned. I delayed the design sprints meant to modernize the product’s look, because the unfinished conversion blocked the rebrand.

**No to a custom documentation site.** By August 2022 only 1% to 8% of the design team had ever viewed the guidelines in our wiki. A custom-built site was proposed, and I had set the criteria for it in advance: feasible, scalable and aligned with the strategy. By January 2023 it had one of six approvals, so I called it off. I built the site on Zeroheight instead, with a first version in one week and the full site in two. We gave up a custom site. The replacement was still in use after I left.

## How I counted

Adoption is easy to target and hard to count. I counted it several ways in two years, and every count was partial.

| Count | When | What it covered | What it showed |
| --- | --- | --- | --- |
| Readiness audit | February 2023 | Components on 90 pages | 20% came from the system |
| Form components | July 2023 | About 2,700 legacy form components | 2,203 replaced, or 81% |
| Audit board | December 2023 | Every audited screen in nine product areas | Where the old components still were |

These rows can’t be read as a trend. They cover different things and count in different ways. That is why the 81% always travels with its denominator: it is a share of form components and says nothing about the rest of the product. No count covered the whole product, and none reached 90%.

## The result

By April 2024 the system had more than 50 new components. By July 2023 it had 379 pages of guidelines. In 2024 I built a library of about 1,000 design tokens myself. The teams behind it grew to 17 hires while the design org went from 12 people to 80.

The tooling stuck. Our Figma plugin became required for final mockups in 2023. In a January 2024 survey, 14 of the 20 people who used it used it every day.

Other things fell short. Legacy data tables stayed in use for almost two years after we deprecated them, which blocked a React upgrade. When I left in January 2025, light and dark modes had reached the product only behind an internal flag.

You can see the same idea at work on this site. Turn on Inspect in Configure, and a component names itself and the tokens it uses. Switch the theme, and those tokens change together.

## What I would do next time

Define adoption once, before setting a target, and measure it the same way across the whole product on a schedule. And start with the fear. Teams worried that a changed component or a slightly reworked screen would move their metrics. I would ask the leaders of design and product to help their people past that from the first day. It held the system back far more than the component library did.
