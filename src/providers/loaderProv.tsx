"use client";

export const LoadProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    // The app shell is server-rendered. A full-screen overlay here used to be
    // present in the initial HTML until hydration completed, masking the hero
    // and making the first meaningful paint look much slower than it is.
    return children;
};
