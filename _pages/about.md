---
permalink: /
title: "Yonglin Huang"
excerpt: "PhD student in Linguistics at Northwestern University. Cantonese phonetics, variation, and sound change."
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<div id="about" class="academic-name-details">
  <p class="academic-chinese-name" lang="zh-Hans">黄咏霖</p>
  <p class="academic-name-reading">Wong4 Wing6 Lam4 · Huáng Yǒnglín</p>
</div>

<p class="academic-kicker">LINGUISTICS · NORTHWESTERN UNIVERSITY</p>

Hi there, I’m Yonglin Huang. I’m a third-year PhD student in the Department of Linguistics at Northwestern University, working with [Dr. Ann Bradlow](https://sites.northwestern.edu/annbradlow/) and a member of the [Speech Communication Research Group](https://sites.northwestern.edu/scrg/).

My research explores language variation and change, with a particular interest in how language contact shapes sound patterns. As a native speaker of Cantonese from Guangzhou, I'm especially interested in phonetic variation across varieties of Cantonese in China and across generations, and the factors that shape this variation. I'm also interested in Cantonese-speaking communities overseas, and in how their sound patterns develop through contact with other languages while maintaining connections with varieties of Cantonese spoken in China.

My recently completed qualifying paper examines the syllable-initial /n/–/l/ merger in Guangzhou Cantonese, focusing on variation in the realization of these sounds across speakers and linguistic contexts. As part of this project, I developed a Guangzhou Cantonese corpus, which I plan to make publicly available. (Stay tuned for updates!) I also compare these patterns with those documented in Hong Kong Cantonese to situate the Guangzhou findings within the broader context of variation and sound change across Cantonese varieties. I will present this project at the upcoming [30th International Conference on Yue Dialects](https://www.cuhk.edu.hk/ics/clrc/yue30/index_en.html) on 12/19/2026.


## Research interests

- Speech production and perception
- Cantonese phonetics and phonology
- Language contact and sound change


## Background

<div class="education-entry">
<div class="cv-entry-row"><span><strong>Northwestern University</strong></span><span class="cv-entry-right"><em>September 2024–present</em></span></div>
<div class="cv-entry-row"><span>Doctor of Philosophy, Linguistics</span><span class="cv-entry-right">Evanston, IL</span></div>
</div>

<div class="education-entry">
<div class="cv-entry-row"><span><strong>Northwestern University</strong></span><span class="cv-entry-right"><em>September 2024–December 2026</em></span></div>
<div class="cv-entry-row"><span>Master’s degree, Linguistics</span><span class="cv-entry-right">Evanston, IL</span></div>
</div>

<div class="education-entry">
<div class="cv-entry-row"><span><strong>Mount Holyoke College</strong></span><span class="cv-entry-right"><em>September 2020–December 2023</em></span></div>
<div class="cv-entry-row"><span>Bachelor of Arts, Psychology & Computer Science</span><span class="cv-entry-right">South Hadley, MA</span></div>
GPA: 3.98/4.0 · Magna cum laude
</div>

## Contact

The best way to reach me is by email at [{{ site.author.email }}](mailto:{{ site.author.email }}).




<section id="research" class="homepage-section">
<h2>Research</h2>
{% assign research_content_page = site.pages | where: "url", "/research/" | first %}
{{ research_content_page.content | markdownify | replace: '<h3', '<h4' | replace: '</h3>', '</h4>' | replace: '<h2', '<h3' | replace: '</h2>', '</h3>' }}
</section>

<section id="teaching" class="homepage-section">
<h2>Teaching</h2>
{% assign teaching_content_page = site.pages | where: "url", "/teaching/" | first %}
{{ teaching_content_page.content | markdownify | replace: '<h2', '<h3' | replace: '</h2>', '</h3>' }}
</section>
