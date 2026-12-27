---
layout: page
title: Projects
permalink: /projects/
---

Selected projects and collaborations.

{% for item in site.data.projects %}
### {{ item.title }}

{{ item.description }}

{% if item.url %}[Project website]({{ item.url }}){% endif %}

{% endfor %}
