import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function GET(request) {
    const searchParams = request.nextUrl.searchParams
    const postCount = (await getCloudflareContext().env.vgx_feed.prepare(
        filterPosts(searchParams.get("c"), searchParams.get("offset"), searchParams.get("limit"))
    ).run()).results;
    return Response.json({ count: postCount[0].count });

    function filterPosts(c, offset, limit) {
        var query = "SELECT Count(*) as count FROM Posts ";
        if (c) {
            query += `JOIN CollectionPosts ON CollectionPosts.post = Posts.postId JOIN Collections ON CollectionPosts.collection = Collections.collectionId WHERE Collections.slug='${c}' `;
        }
        return query;
    }
}