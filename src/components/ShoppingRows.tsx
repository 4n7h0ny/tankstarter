import React from "react";
import { ShoppingItem } from "@/lib/equipment";
import { amazonSearchUrl } from "@/lib/site";

/** Checklist rows: tick box, sized item, one-line reason and one Amazon button. */
export default function ShoppingRows({ items }: { items: ShoppingItem[] }) {
  return (
    <div>
      {items.map((item) => (
        <div className="item" key={item.id}>
          <input type="checkbox" aria-label={`Mark ${item.label} as bought`} />
          <div>
            <div className="what">
              {item.label}
              {item.spec ? (
                <>
                  : <b>{item.spec}</b>
                </>
              ) : null}
            </div>
            <div className="why">{item.why}</div>
          </div>
          <a
            className="buy"
            href={amazonSearchUrl(item.amazonQuery)}
            target="_blank"
            rel="noopener noreferrer sponsored"
          >
            {item.linkLabel} <span aria-hidden="true">↗</span>
          </a>
        </div>
      ))}
    </div>
  );
}
