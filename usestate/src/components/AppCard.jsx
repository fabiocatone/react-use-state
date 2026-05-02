import {languages} from "../languages.js"
import { useState } from "react"
export default function AppCard () {
const [isClicked,setIsClicked] = useState(null)
    function clicked (id) {
        setIsClicked(id);
        
    }
    return(
        <div>
            {languages.map((language) => (
                <div key={language.id}>
                    <button onClick={() => clicked(language.id)} className={isClicked === language.id ? "active" : ""}>{language.title}</button>
                     <p>{isClicked === language.id ? language.description : ""}</p>
                </div>
            ))}
        </div>
              
      
    )
}