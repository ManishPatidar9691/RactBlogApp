import React from "react";

function Container({children}) {
    return <div className='w-full max-w-7xl mx-auto px-4'>{children}</div>;
}

export default Container;

//Container is a simple wrapper component that provides consistent styling and layout 
// for its children. It centers the content and limits the maximum
//  width to ensure a clean and organized appearance across different screen sizes.