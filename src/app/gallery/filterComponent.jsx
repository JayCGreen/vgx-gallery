'use client'
import { Folder } from "@deemlol/next-icons";
import { useSearchParams } from 'next/navigation';
export default function GalleryFilter({ collection }) {
    const searchParams = useSearchParams()
    //const [collection, setCollection] = useState()
    const currColl = searchParams.get("c");
    console.log("collection be", collection, collection.find((el) => el.slug == "r34"))
    var collDesc = (collection.find((el) => el.slug == currColl))
    return (
        <>
            <h4 style={{}}> Gallery</h4>
            <h2 style={{}}><Folder /> <select style={{ fontSize: "inherit", background: "none", border: "none" }} onChange={(val) => { console.log("value be", val); window.location.href = val.target.value ? `gallery?c=${val.target.value}` : `gallery` }}>
                <option value="" selected={!currColl}>All</option>
                {collection.map((group) => (
                    <option key={`coll${group.collectionId}`} value={group.slug} selected={currColl == group.slug}>{group.collectionDisplay}</option>
                ))}
            </select>
            </h2>
            {collDesc && collDesc.collectionDesc ? <h4 style={{padding: ".5rem"}}>{collDesc.collectionDesc}</h4> : ""}
        </>
    )
}