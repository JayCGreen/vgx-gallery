'use client'
import { useState, useEffect } from "react"
import style from "./lightbox.module.css"
import PillBox from "../pillbox";
import { X, Repeat } from "@deemlol/next-icons";


export default function Lightbox({ items, index, setIndex }) {
    //const [lightboxIndex, setIndex] = useState(index);
    const [showInfo, setShowInfo] = useState(-1);
    const [position, setPosition] = useState();
    //const post = items[index]
    /*
    useEffect(()=>{
        setIndex(index)
    }, [index])
    */

    const len = items?.length;
    useEffect(() => {
        function handSwipe(e) {
            var change = e.target.scrollTop;
            if (e.isTrusted && position) {
                if (position > change) {
                    setIndex(index - 1)
                }
                else if (position < change) {
                    setIndex(index + 1)
                }
            }
            setPosition(change)

        }
        if (!position && position !== 0){
            document.getElementsByClassName("activeImg")[0]?.scrollIntoView({ behavior: "instant" });
        }
        document.getElementById("lightScroller")?.addEventListener("scrollend", handSwipe)


        /*
        const ctx = document.getElementById("canvasTest")?.getContext("2d");
        const img = new Image();
        img.src = items[index]?.uri
        
        img.addEventListener("load", () => {
            if (ctx) {
            ctx.drawImage(img, 0, 0)
            ctx.scale(.5, .5)
            console.log("in the drawer", img, ctx)
        }
        });
        */
        return () => document.getElementsByClassName("lightScroller")[0]?.removeEventListener("scroll", handSwipe)
    }, [index, position])


    return (<>
        {index != undefined ? <div className={style.lightbox}>

            <div className={style.lightScroller} id="lightScroller">
                {items.map((post, i) => (
                    <div key={`lb_${post.postId}`} className={`${style.lightboxContent} ${i == index ? "activeImg" : ""}`} style={{ "--i": i }}>
                        <div className={`${style.lightItem} ${showInfo == i ? style.lightItemFlip : ""}`}>
                            <div className={style.lightItemFront}>
                                <img className={style.lightboxImg} src={post.source}></img>
                                {true ?

                                    <div className={style.postInfo}>
                                        {/*
                                    <div className={style.postHeader}>
                                        <h2>{post.title}</h2>
                                        <p>{post.uploadDate?.split(" ")[0]}</p>
                                    </div>
                                    */}
                                        <div style={{ width: "100%", display: "flex", gap: "2%" }}>
                                            <button style={{ width: "100%" }} onClick={() => setShowInfo(showInfo == i ? -1 : i)}><Repeat /></button>
                                            <button style={{ borderRadius: 100, display: "flex", justifyContent: "center", padding: "2px" }} onClick={() => {
                                                setIndex()
                                                setPosition()
                                            }}> <X /></button>
                                        </div>

                                    </div> : null}

                                <div className={style.lightItemBack}>
                                    <div className={style.postInfo}>
                                        <div className={style.postHeader}>
                                            <h2>{post.title}</h2>
                                            <p>{post.createdDate?.split(" ")[0]}</p>
                                        </div>
                                        <p>{post.description}</p>
                                        {post.collections?.length > 0 ? <div>
                                            <PillBox editable={false} group={post.collections}></PillBox>
                                        </div> : null}
                                        {post.tags?.length > 0 ? <div>
                                            <PillBox editable={false} group={post.tags}></PillBox>
                                        </div> : null}
                                        <div style={{ width: "100%", display: "flex", gap: "2%" }}>
                                            <button style={{ width: "100%" }} onClick={() => setShowInfo(showInfo == i ? -1 : i)}><Repeat /></button>
                                            <button style={{ borderRadius: 100, display: "flex", justifyContent: "center", padding: "2px" }} onClick={() => setIndex()}> <X /></button>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>))}

            </div>
        </div> : null}
    </>)
}