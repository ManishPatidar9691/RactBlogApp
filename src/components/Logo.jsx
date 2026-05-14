import React from "react";

function Logo({ width = "100px" }) {
    return (
        <div style={{ width }}>Logo</div>
    )
}

export default Logo;

// The Logo component is a simple functional component that accepts a width prop to control its size. 
// It renders a div with the text "Logo" and applies the specified width. 
// This component can be used throughout the application to maintain a consistent logo display.