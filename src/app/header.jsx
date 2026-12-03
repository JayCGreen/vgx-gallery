
"use client"
import NavMenu from "./navMenu";
import style from "./navMenu.module.css";
import {X,  Menu } from "@deemlol/next-icons";
import { useState } from "react";
//import Image from "next/image";

export default function Header() {
    const [collapseMenu, setCollapseMenu] = useState(true);
    return (<div style={{ alignSelf: "center", display: "flex", justifyContent: "center" }}>
        <div className={style.header}>
            <div style={{ alignSelf: "center", display: "flex", alignItems: "center" }}>
                <a href="/" className={style.link} style={{ width: "100%", display: "flex", alignItems: "center", textDecoration: "none", justifyContent: "center" }}>
                    <img src="/icon.png" style={{ height: "5vh" }}></img>
                </a>
            </div>
            <button className={style.collapseButton} onClick={() => setCollapseMenu(!collapseMenu)}><Menu /></button>
            <NavMenu></NavMenu>
        </div>
        <div className={`${style.thumbMenu}`}>
            <div className={`${style.cover} ${!collapseMenu? style.showCover : ""}`}>
            <NavMenu collapse={collapseMenu} mobileMenu={true} setCollapse={setCollapseMenu}></NavMenu>
            </div>
            <button className={`${style.thumbButton} ${!collapseMenu ? style.thumbButtonActive : ""}`} onClick={() => setCollapseMenu(!collapseMenu)}>
                {collapseMenu ?
                <><Menu /><span>Nav</span></> : <X />}</button>
        </div>
    </div>)
}