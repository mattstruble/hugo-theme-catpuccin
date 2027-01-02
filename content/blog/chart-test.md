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

## Inline charts

The `inline` flag floats a chart beside the prose instead of breaking the
column; `side` picks the side (`left` or `right`, default `right`). Hugo
forbids mixing the bare-word flag with named params, so anything combined
with another param is written `inline=true`. Below the medium breakpoint the
float collapses back to a full-width block.

{{< chart inline >}}
{
  "type": "bar",
  "data": {
    "labels": ["Alpha", "Beta", "Gamma"],
    "datasets": [{ "label": "Inline", "data": [7, 3, 9] }]
  },
  "options": { "responsive": true, "aspectRatio": 1.5 }
}
{{< /chart >}}

This paragraph sits beside the floated chart above. Text wraps around the
float, which is the whole point: small charts and code live in the prose
column rather than interrupting it. A reader's eye stays on the line it is
on, and the chart becomes a marginal note instead of a wall. Resize the
window narrow to watch the float collapse to a block, and check that the
canvas does not oscillate in width while you do — that is the one failure
mode this layout is known for.

{{< chart inline=true side=left >}}
{
  "type": "line",
  "data": {
    "labels": ["Mon", "Tue", "Wed", "Thu", "Fri"],
    "datasets": [{ "label": "Left", "data": [3, 5, 2, 8, 6] }]
  },
  "options": { "responsive": true, "aspectRatio": 1.5 }
}
{{< /chart >}}

This second chart floats left, and this paragraph wraps around its other
side. Alternating sides is an authoring choice — the theme deliberately does
not try to alternate automatically, because the prose, not the DOM order,
knows which side a figure belongs on.

{{< codecard inline=true title="Inline codecard" lang="rust" >}}

```rust
fn main() {
    println!("floated");
}
```

{{< /codecard >}}

A codecard can float too. Long lines scroll inside the card rather than
widening the float, so keep inline cards to short excerpts.

One float caveat: floats only push aside line boxes, so always follow an
inline shortcode with a paragraph. A full-width block placed directly after
a float can slide beneath it instead of starting below.
