import { languages } from "../languages.js"
import { useState } from "react"
export default function AppCard() {


    const [isClicked, setIsClicked] = useState(null)
    function clicked(id,title,description) {
        setIsClicked(id);
       
    }




    return (
        <div>
            {languages.map((language) => (
                <div key={language.id}>
                    <button onClick={() => clicked(language.id,language.title,language.description)} className={isClicked === language.id ? "active" : ""}>{language.title}</button>
                    <p>{isClicked === language.id ? language.description : ""}</p>
                </div>
            ))}

            <section className="card">
                <h1 className="titleCard"></h1>
                <p className="descriptionCard"></p>
            </section>
        </div>


    )
}