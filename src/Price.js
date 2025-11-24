//src/Price.js

import React from "react";
import product from "./product";

function Price() {
    return <h4 style={{ color: "green" }}>{product.price}</h4>;
    //return <h4 style={{ color: "green" }}>{props.price}</h4>;
}

export default Price;