'use server'
import { getCloudflareContext } from "@opennextjs/cloudflare";
export async function addArticle(formData) {
    try {
        console.log("whats the prob", formData)
        const { env } = getCloudflareContext()
        const db = env.vgx_feed;
        //Insert post into table
        await db.prepare("INSERT INTO News (title, subtitle, body, slug, postDate) VALUES (?, ?, ?, ?, datetime('now','localtime'))")
            .bind(
                formData.get("title"),
                formData.get("subtitle"),
                formData.get("id"),
                formData.get("body"),

            ).run();
        console.log("Upload Complete")
    }
    catch (e) {
        console.log(e)
    }
}