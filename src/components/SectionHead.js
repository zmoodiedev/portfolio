import React from 'react';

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
