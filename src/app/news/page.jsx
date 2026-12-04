'use client'
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation"


export default function NewsPanel() {
    const searchParams = useSearchParams();
    const [articles, setArticles] = useState([]);
    const [groupedArticles, setGroupedArticles] = useState({})
    const [newsPage, setNewsPage] = useState(0);
    const pageSize = 10;
    var groupByYear = {};
    useEffect(() => {
        async function fetchData() {
            var items = await grabArticles();
            var currVis = articles.concat(items);

            setArticles(currVis)

            currVis.forEach((el) => {
                if (!el) {
                    return
                }
                //get the year,
                var year = new Date(el.postDate).getFullYear();
                if (groupByYear[year]) {
                    groupByYear[year].push(el)
                }
                else {
                    groupByYear[year] = [el];
                }
            })
        }
        fetchData().then(() => {
            setGroupedArticles(groupByYear)
        })
    }, [newsPage])
    //console.log("newsPage be", articles)

    return (
        <div>
            {
                articles.length ?
                    <ul>
                        {articles.map((el) => (
                            <li key={`newsArticle${el.newsId}`} >
                                <a href={`news/${el.slug}`} style={{display: "block"}}>
                                    <h4>{el.title}</h4>
                                    <h5>{el.subtitle}</h5>
                                </a>
                            </li>
                        ))}
                    </ul>
                    : <h4>No news articles at this time</h4>
            }
        </div>
    )

    async function grabArticles() {
        var f = await fetch(`actions/articles?limit=10&offset=${newsPage * 10}${searchParams.get("c") ? "&c=" + searchParams.get("c") : ""}`);
        var dataList = await f.json();
        return Promise.all(dataList.posts.map(async (el) => {
            //if theres a cover
            if (el.r2CoverId) {
                var url = await fetch(`actions/media?id=${el.r2CoverId}`).then((res) => res.blob()).then((b) => URL.createObjectURL(b));
                return { ...el, source: url }
            }
            return el;
        }))
    }
}