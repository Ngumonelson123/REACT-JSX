//src/Images.js

import React from "react";
import product from "./product";

function Images() {
    return  (
        <img
            src={product.image}
            alt={product.name}
            style={{ width: "100%", borderRadius: "10px" }}
            />
    );
}

export default Images;