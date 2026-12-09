"use client";

import React, { forwardRef } from 'react';

const NavBtn = forwardRef(({ toggleNav, isActive }, ref) => (
    <button
        ref={ref}
        type="button"
        id="navBtn"
        aria-expanded={isActive}
        aria-controls="site-menu"
        aria-label={isActive ? 'Close menu' : 'Open menu'}
        onClick={toggleNav}
    >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
    </button>
));

NavBtn.displayName = 'NavBtn';

export default NavBtn;
