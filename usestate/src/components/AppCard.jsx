import { languages } from "../languages.js"
import { useState } from "react"
export default function AppCard() {


    const [isClicked, setIsClicked] = useState(null)
    function clicked(index) {
        setIsClicked(index);
       
    }




    return (
        <div>
            {languages.map((language,index) => (
                <div key={language.id}>
                    <button onClick={() => clicked(index)} className={isClicked === index ? "active" : ""}>{language.title}</button>
                    <p>{isClicked === index ? language.description : ""}</p>
                </div>
            ))}

            <section className="card">
                <h1 className="titleCard">{isClicked !== null ?  languages[isClicked].title : "" }</h1>
                <p className="descriptionCard">{isClicked !== null ? languages[isClicked].description : ""}</p>
            </section>
        </div>


    )
}