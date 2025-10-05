import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/FloralsAdmin.css";
import AFloralDecorByType from "./AFloralDecorByType";


function FloralDecor({ type }) {

  return (
    <div className="FloralDecorMain">
    <h3  >ALL FLORAL DECORS</h3>
    <h5>ENTRANCE ARCH</h5>
<AFloralDecorByType type="entranceArch" />

<h5>NAME BOARD</h5>
<AFloralDecorByType type="nameBoard" />

<h5>SETTE BACK</h5>
<AFloralDecorByType type="setteBack" />

<h5>SETTE</h5>
<AFloralDecorByType type="sette" />

<h5>TABLE DECOR</h5>
<AFloralDecorByType type="tableDecor" />

<h5>PORUWA</h5>
<AFloralDecorByType type="poruwa" />

<h5>DINNING TABLE</h5>
<AFloralDecorByType type="dinningTable" />

<h5>CAKE TABLE</h5>
<AFloralDecorByType type="cakeTable" />

<h5>ASHER TABLE</h5>
<AFloralDecorByType type="asherTable" />

<h5>CHAMPAGNE FOUNTAIN</h5>
<AFloralDecorByType type="champagneFountain" />

<h5>MILK FOUNTAIN</h5>
<AFloralDecorByType type="milkFountain" />

<h5>OIL LAMP</h5>
<AFloralDecorByType type="oilLamp" />

<h5>CAR DECOR</h5>
<AFloralDecorByType type="carDecor" />

    </div>
  );
}

export default FloralDecor;
