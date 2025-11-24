// src/app.js

import React from "react";
import { Card } from  "react-bootstrap";

import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";


const firstName = "Nelson";

function App() {
  return (
    <div style={{ width: "350px", margin: "40px auto" }}>
      <Card className="shadow-lg p-3" style={{ borderRaduis: "15px" }}>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
          </Card.Body>
          </Card>
          {/* Message Section */}
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            {firstName ? (
              <>
              <h3>Hello, {firstName}!</h3>
              <img
                src="https://cdn-icons-png.flaticon.com/512/1946/1946429.png"
                alt="hello icon"
                style={{ width: "80px", marginTop: "10px" }}
                />
                </>
                ) : (
                  <h3>Hello, there!</h3>
                )}
                </div>
                </div>
  );
}
export default App;