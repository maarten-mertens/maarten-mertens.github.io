---
layout: page
title: Publications
permalink: /publications/
---

A selection of my publications.

{% for item in site.data.publications %}
### {{ item.title }}

{{ item.authors }} · *{{ item.venue }}*, {{ item.year }}

{% if item.url %}[Read publication]({{ item.url }}){% endif %}
{% if item.description %}

{{ item.description }}
{% endif %}

{% endfor %}
