import React, { Component } from "react";
import { Route, NavLink, HashRouter, Routes } from "react-router-dom";
import Jason from "./Jason";
import Ghostface from "./Ghostface";
import Chucky from "./Chucky";

class Main extends Component {
  render() {
    return (
      <HashRouter>
        <div>
          <h1>Slasher villains</h1>
          <ul className="header">
            <li>
              <NavLink exact to="/">Jason</NavLink>
            </li>
            <li>
              <NavLink to="/Chucky">Chucky</NavLink>
            </li>
            <li>
              <NavLink to="/Ghostface">Ghostface</NavLink>
            </li>
          </ul>
          <div className="content">
            <Routes>
            <Route exact path="/" element={<Jason/>} />
            <Route path="/Chucky" element={<Chucky/>} />
            <Route path="/Ghostface" element={<Ghostface/>} />
            </Routes>
          </div>
        </div>
      </HashRouter>
    );
  }
}

export default Main;
