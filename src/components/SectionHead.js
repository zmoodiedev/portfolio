import React from 'react';

/* Numbered, terminal-flavoured section heading: "01 // about" above a
   display-font title. Pass `accent` to colour the last word teal. */
const SectionHead = ({ index, label, title, accent, id, className = '' }) => (
    <div className={`section-head ${className}`}>
        <span className="section-kicker" aria-hidden="true">
            <span className="section-index">{index}</span>
            <span>{`// ${label}`}</span>
        </span>
        <h2 className="section-title" id={id}>
            {title}
            {accent && <> <em>{accent}</em></>}
        </h2>
    </div>
);

export default SectionHead;
