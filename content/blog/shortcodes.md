---
title: "Shortcodes"
date: "2024-04-26"
description: "Examples of available shortcodes"
toc: true
tags :
    - "markdown"
    - "advanced-example"

categories :
    - "themes"
    - "syntax"

series:
  - "Themes Guide"
references:
  - key: "tufte"
    text: "Edward Tufte, *Envisioning Information*. The margin-note layout this theme borrows from."
  - key: "webtrotion"
    text: "[Webtrotion](https://nerdymomocat.github.io/posts/webtrotion-20-footnotes-citations-and-json5-config/), whose footnote and citation behavior these shortcodes follow."
  - key: "unused"
    text: "A reference never cited in the text — it gets no number and shows nowhere."
---

## Admonition

{{< admonition type=note >}} A **note** banner {{< /admonition >}}

{{< admonition type="info" >}} An **info** banner {{< /admonition >}}

{{< admonition type="tip" >}} A **tip** banner {{< /admonition >}}

{{< admonition type="success" >}} A **success** banner {{< /admonition >}}

{{< admonition type="warning" >}} A **warning** banner {{< /admonition >}}

{{< admonition type="error" >}} An **error** banner {{< /admonition >}}

{{< admonition type="example" >}} An **example** banner {{< /admonition >}}

The `admonition` shortcode has the following named parameters:

- **type** _\[optional\]_\
  The type of the `admonition`, default value is `note`.
- **title** _\[optional\]_\
  title of the `admonition` banner, default value is the value of the **type** parameter.

Example `admonition` input:

```markdown
{{</* admonition type=success title="This has been a great success" */>}}
  This was a triumph
{{</* /admonition */>}}
```

{{< admonition type=success title="This has been a great success" >}}
This was a triumph
{{< /admonition>}}

## Center Quote

{{< center-quote >}}
Test quote
{{< /center-quote >}}

```markdown
{{</* center-quote */>}}
Test quote
{{</* /center-quote */>}}
```

## Mermaid

The `mermaid` shortcode supports diagrams in Hugo with the
[Mermaid](https://mermaid.js.org/) library.

**Mermaid** is a library to help generate diagrams and flowcharts from text,
in a similar manner as Markdown.

Just insert your mermaid code in the `mermaid` shortcode and that's it.

### Flowchart

```markdown
{{</* mermaid */>}}
graph LR;
    A[Hard edge] -->|Link text| B(Round edge)
    B --> C{Decision}
    C -->|One| D[Result one]
    C -->|Two| E[Result two]
{{</* /mermaid */>}}
```

{{< mermaid >}}
graph LR;
    A[Hard edge] -->|Link text| B(Round edge)
    B --> C{Decision}
    C -->|One| D[Result one]
    C -->|Two| E[Result two]
{{< /mermaid >}}

### Sequence Diagram

```markdown
{{</* mermaid */>}}
sequenceDiagram
    participant Alice
    participant Bob
    Alice->>John: Hello John, how are you?
    loop Healthcheck
        John->John: Fight against hypochondria
    end
    Note right of John: Rational thoughts <br/>prevail...
    John-->Alice: Great!
    John->Bob: How about you?
    Bob-->John: Jolly good!
{{</* /mermaid */>}}
```

{{< mermaid >}}
sequenceDiagram
    participant Alice
    participant Bob
    Alice->>John: Hello John, how are you?
    loop Healthcheck
        John->John: Fight against hypochondria
    end
    Note right of John: Rational thoughts prevail...
    John-->Alice: Great!
    John->Bob: How about you?
    Bob-->John: Jolly good!
{{< /mermaid >}}

### Class Diagram

```markdown
{{</* mermaid */>}}
classDiagram
    Animal <|-- Duck
    Animal <|-- Fish
    Animal <|-- Zebra
    Animal : +int age
    Animal : +String gender
    Animal: +isMammal()
    Animal: +mate()
    class Duck{
        +String beakColor
        +swim()
        +quack()
    }
    class Fish{
        -int sizeInFeet
        -canEat()
    }
    class Zebra{
        +bool is_wild
        +run()
    }
{{</* /mermaid */>}}
```

{{< mermaid >}}
classDiagram
    Animal <|-- Duck
    Animal <|-- Fish
    Animal <|-- Zebra
    Animal : +int age
    Animal : +String gender
    Animal: +isMammal()
    Animal: +mate()
    class Duck{
        +String beakColor
        +swim()
        +quack()
    }
    class Fish{
        -int sizeInFeet
        -canEat()
    }
    class Zebra{
        +bool is_wild
        +run()
    }
{{< /mermaid >}}

### State Diagram

```markdown
{{</* mermaid */>}}
stateDiagram-v2
    [*] --> Still
    Still --> [*]
    Still --> Moving
    Moving --> Still
    Moving --> Crash
    Crash --> [*]
{{</* /mermaid */>}}
```

{{< mermaid >}}
stateDiagram-v2
    [*] --> Still
    Still --> [*]
    Still --> Moving
    Moving --> Still
    Moving --> Crash
    Crash --> [*]
{{< /mermaid >}}

### Entity Relationship Diagram

```markdown
{{</* mermaid */>}}
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ LINE-ITEM : contains
    CUSTOMER }|..|{ DELIVERY-ADDRESS : uses
{{</* /mermaid */>}}
```

{{< mermaid >}}
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ LINE-ITEM : contains
    CUSTOMER }|..|{ DELIVERY-ADDRESS : uses
{{< /mermaid >}}

### User Journey

```markdown
{{</* mermaid */>}}
journey
    title My working day
    section Go to work
      Make tea: 5: Me
      Go upstairs: 3: Me
      Do work: 1: Me, Cat
    section Go home
      Go downstairs: 5: Me
      Sit down: 5: Me
{{</* /mermaid */>}}
```

{{< mermaid >}}
journey
    title My working day
    section Go to work
      Make tea: 5: Me
      Go upstairs: 3: Me
      Do work: 1: Me, Cat
    section Go home
      Go downstairs: 5: Me
      Sit down: 5: Me
{{< /mermaid >}}

### Gantt

```markdown
{{</* mermaid */>}}
gantt
dateFormat YYYY-MM-DD
title Adding GANTT diagram to mermaid
excludes weekdays 2014-01-10

section A section
Completed task            :done,   des1, 2014-01-06,2014-01-08
Active task               :active, des2, 2014-01-09, 3d
Future task               :        des3, after des2, 5d
Future task2              :        des4, after des3, 5d
{{</* /mermaid */>}}
```

{{< mermaid >}}
gantt
dateFormat YYYY-MM-DD
title Adding GANTT diagram to mermaid
excludes weekdays 2014-01-10

section A section
Completed task            :done,   des1, 2014-01-06,2014-01-08
Active task               :active, des2, 2014-01-09, 3d
Future task               :        des3, after des2, 5d
Future task2              :        des4, after des3, 5d
{{< /mermaid >}}

### Pie chart

```markdown
{{</* mermaid */>}}
pie
    "Dogs" : 386
    "Cats" : 85
    "Rats" : 15
{{</* /mermaid */>}}
```

{{< mermaid >}}
pie
    "Dogs" : 386
    "Cats" : 85
    "Rats" : 15
{{< /mermaid >}}

### Requirement Diagram

```markdown
{{</* mermaid */>}}
requirementDiagram

requirement test_req {
id: 1
text: the test text.
risk: high
verifymethod: test
}

element test_entity {
type: simulation
}

test_entity - satisfies -> test_req
{{</* /mermaid */>}}
```

{{< mermaid >}}
requirementDiagram

requirement test_req {
id: 1
text: the test text.
risk: high
verifymethod: test
}

element test_entity {
type: simulation
}

test_entity - satisfies -> test_req
{{< /mermaid >}}

### Git Graph

```markdown
{{</* mermaid */>}}
gitGraph
    commit
    commit
    branch develop
    checkout develop
    commit
    commit
    checkout main
    merge develop
    commit
    commit
{{</* /mermaid */>}}
```

{{< mermaid >}}
gitGraph
    commit
    commit
    branch develop
    checkout develop
    commit
    commit
    checkout main
    merge develop
    commit
    commit
{{< /mermaid >}}

## Code Card

The `codecard` shortcode wraps a code block in a titled card with an optional
`given` and `returns` line, for the kind of block a post refers back to by
name. The inner content is markdown, so it holds a normal fenced code block.

{{< codecard title="Days in a month" given="`year`, `month`"
    returns="`28` to `31`" >}}

```python
def days_in_month(year, month):
    if month == 2 and is_leap_year(year):
        return 29
    return [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1]
```

{{< /codecard >}}

## Code Tabs

The `codetabs` shortcode shows two or more variants of the same block behind
tabs. Each tab starts with an HTML comment of the form `<!-- tab: Title -->`
and its body is markdown. The first tab is open on load, and every tab body is
in the page, so the content is searchable and works without JavaScript.

{{< codetabs >}}
<!-- tab: With a lookup table -->
```python
DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

def days_in_month(year, month):
    return 29 if (month == 2 and is_leap_year(year)) else DAYS[month - 1]
```
<!-- tab: Without -->
```python
def days_in_month(year, month):
    if month == 2 and is_leap_year(year):
        return 29
    return [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1]
```

{{< /codetabs >}}

Line numbers come from Prism's `line-numbers` plugin, which the theme loads
by default, so every fenced block on the site is numbered.

## Chart

The `chart` shortcode renders an interactive
[Chart.js](https://www.chartjs.org/) chart. The shortcode body is a Chart.js
configuration object in its native `{ type, data, options }` format.

Colors are not part of the payload: they are resolved from the catppuccin CSS
custom properties of the active theme, and re-resolved when the theme changes.
A color you set in the payload wins over the theme color when it is authored
on a property the theme writes explicitly: dataset `borderColor` /
`backgroundColor`, the legend label color
(`options.plugins.legend.labels.color`), and per-scale `ticks.color`,
`grid.color`, and `title.color`. The chart-wide `options.color` is honored
for chart-wide text but does not cascade into the legend labels or scale
elements, which are themed per-property.

### Bar chart

```markdown
{{</* chart */>}}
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
{{</* /chart */>}}
```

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

### Line chart

```markdown
{{</* chart */>}}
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
{{</* /chart */>}}
```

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

## Margin notes

The `footnote` shortcode places an auto-lettered note (a, b, c…) in the right
margin on wide screens (≥1600px); on narrower ones the marker shows a popover
on hover or keyboard focus, and clicking or tapping it jumps to the note's
entry in the **Footnotes** section at the end of the page. The popover opens
at the marker and stays clamped inside the column. Backlinks run both ways;
numbers are reserved for references and citations. Resize the
window to watch the note move between the margin and the popover.

The render takes the cats' photos as input{{< footnote >}}not just text — the
reference photos condition the whole pipeline{{< /footnote >}}, and it can't
co-tenant with interactive serving{{< footnote >}}it peaks at 16.8 GiB of a
24 GiB card{{< /footnote >}}, so the card has to be handed over. Notes support
**markdown** — links like [this one](https://gohugo.io), `inline code`, and
backlinks (↩) home. Keep each note to one paragraph.

## References

The `ref` shortcode cites entries from the page's `references:` front-matter
list, numbered by list order: the same key always gets the same number, the
first use puts the reference in the right margin, and repeat uses render
just the number, linking to the References section below. Numbers are
reserved for references — letters are for footnotes.

First use puts Tufte in the margin{{< ref "tufte" >}}, and a repeat is
just the number{{< ref "tufte" >}}. Two citations in one line
concatenate{{< ref "webtrotion" >}}{{< ref "tufte" >}}, and each
reference stacks in the margin only once.
