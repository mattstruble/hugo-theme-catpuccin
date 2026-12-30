---
title: "Chart Test"
description: "A test page for the chart shortcode: a bar chart and a line chart, rendered with Chart.js and themed from the catppuccin CSS custom properties."
date: 2026-12-28
tags: ["test"]
---

This page exercises the `chart` shortcode. Colors are resolved from the active
catppuccin theme and re-resolved when the theme changes, so both charts should
track the light/dark toggle.

## Bar chart

{{< chart >}}
{
  "type": "bar",
  "data": {
    "labels": ["Alpha", "Beta", "Gamma", "Delta"],
    "datasets": [
      { "label": "Series A", "data": [12, 19, 3, 5] },
      { "label": "Series B", "data": [2, 8, 15, 11] }
    ]
  },
  "options": {
    "responsive": true,
    "scales": {
      "y": { "beginAtZero": true, "title": { "display": true, "text": "Count" } }
    }
  }
}
{{< /chart >}}

## Line chart

{{< chart >}}
{
  "type": "line",
  "data": {
    "labels": ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    "datasets": [
      { "label": "Uptime %", "data": [99.2, 99.8, 97.4, 99.9, 99.5, 100] },
      { "label": "Latency ms", "data": [180, 165, 240, 150, 172, 141] }
    ]
  },
  "options": {
    "responsive": true,
    "scales": { "y": { "beginAtZero": true } }
  }
}
{{< /chart >}}
