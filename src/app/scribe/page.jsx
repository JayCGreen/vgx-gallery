
import {addArticle} from "./actions"

export default function ScribePage(){
        var inputFields = [
        {
            label: "Title",
            id: "title",
            type: "text",
            name: "title"
        },
        {
            label: "Subtitle",
            id: "subtitle",
            type: "text",
            name: "subtitle"
        },
        {
            label: "Id",
            id: "id",
            type: "text",
            name: "id"
        },
        {
            label: "Body",
            id: "body",
            type: "text",
            style: { height: "2rem", width: "100%" },
            textArea: true,
            name: "body"
        }
    ]

    return(
        <main>
            <form action={addArticle}>
                {
                    inputFields.map((el) => (
                        <div key={el.id} >
                            <label htmlFor={el.id}>{el.label}</label>
                            {el.textArea ? <textarea name={el.name} id={el.id} style={el.style}></textarea> : <input name={el.name} id={el.id} style={el.style} type={el.type} autoComplete={"off"}></input>}
                            
                        </div>
                    ))
                }
                <input type="submit" value="Post Article"></input>
            </form>
        </main>
    )
}