import { getCloudflareContext } from "@opennextjs/cloudflare";

export default async function ArticlePage({params}){
    const {id} = await params;
    const { env } = await getCloudflareContext({ async: true });
    const article = (await env.vgx_feed.prepare(
        "SELECT * FROM News WHERE slug = ?"
    ).bind(id).run()).results[0];
    console.log(id, article)
    return (<main>
        <h5>{new Date(article.postDate.split(" ")[0]).toDateString()}</h5>
        <h3>{article.title}</h3>
        <h4>{article.subtitle}</h4>
        <span dangerouslySetInnerHTML={{__html: article.body}} style={{whiteSpace: "pre-wrap"}}>
        </span>
    </main>)
}