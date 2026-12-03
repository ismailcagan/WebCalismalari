import { createRoot } from "react-dom/client";
import "./App.css";

const rootElement = document.querySelector("#root");

function App() {
    return (
        <div>
            <JSXKullanimi/>
        </div>
    )
}

function JSXKullanimi(){
    var baslik = "My Header";

    function Aciklama(){
        return "lorem impus dolor sit amed lorem impus dolor sit amed lorem impus dolor sit amed"
    }
    var avatar = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHP5cV28OOIxx_N3kqcGAgmf-ecmq-skPB1dhyN9cY1Q&s=10';
    
    return (
        <div className="card">
            <img src={avatar}></img>
            <h1>{baslik}</h1>
            <p>{Aciklama()}</p>
        </div>
    )
}

function Header() {
    return (
        <div className="title">
            <h1>Team Member</h1>
            <p>lorem impus dolor sit amed lorem impus dolor sit amed lorem impus dolor sit amed</p>
        </div>
    )
}
function TeamMembers() {
    return (
        <ul class="team">
            <TeamMember />
            <TeamMember />
            <TeamMember />
            <TeamMember />
        </ul>
    )
}
function TeamMember() {
    return (
        <li class="member co-funder">
            <div class="thumb"><img src="" /></div>
            <div class="description">
                <h3>Alex Vazquez</h3>
                <p>lorem impus dolor sit amed lorem impus dolor sit amed lorem impus dolor sit amed</p>
            </div>
        </li>
    )
}

createRoot(rootElement).render(
    <App />
);