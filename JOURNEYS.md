# OnlyFlakes: user journeys

The visitor's path through the app, and the creator's life cycle. A visitor's tip is where the two meet.

```mermaid
flowchart LR
  subgraph Visitor
    direction TB
    v1[Opens the feed] --> v2[Picks a creator]
    v2 --> v3[Sees a blurred post]
    v3 --> v4[Subscribes and unlocks]
    v4 --> v5[Watches them melt]
    v5 --> v6[Tips snowballs]
    v6 --> v7[Sees them saved or melted]
    v7 --> v8[Comes back to check]
  end

  subgraph Creator
    direction TB
    c1[Born with a starting mass] --> c2[Debuts in the feed]
    c2 --> c3{City temperature}
    c3 -->|below -1°C| c4[Thriving]
    c3 -->|-1 to 1°C| c5[Nervous]
    c3 -->|above 1°C| c6[Melting]
    c6 -->|mass reaches 0| c7[Melted]
  end

  v6 -.->|+5% mass| c6
```

Creators are ready-made characters. Letting people add their own snowperson ("creator mode") is a stretch goal and isn't shown here.
