import { createRoot } from "react-dom/client";
import "./App.css";
import { StrictMode } from "react";

const rootElement = document.querySelector("#root");

var Data = [{
    name: "isim_1",
    description: "Açiklama_1",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHP5cV28OOIxx_N3kqcGAgmf-ecmq-skPB1dhyN9cY1Q&s=10",
    isActive: true
},
{
    name: "isim_2",
    description: "Açiklama_2",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHP5cV28OOIxx_N3kqcGAgmf-ecmq-skPB1dhyN9cY1Q&s=10",
    isActive: true
},
{
    name: "isim_3",
    description: "Açiklama_3",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHP5cV28OOIxx_N3kqcGAgmf-ecmq-skPB1dhyN9cY1Q&s=10",
    isActive: false
},
]

function App() {
    return (
        <div>
            <Header />
            <TeamMembers />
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
        <ul>
            {
                Data.map((member) =>
                    <TeamMember
                        key={member.name}
                        name={member.name}
                        description={member.description}
                        image={member.image}
                        isActive={member.isActive}
                    />
                )
            }
        </ul>
    )
}
function TeamMember(props) {
    const activeClass = props.isActive ? "Aktif":"AktifDegil"
    return (
        <li>
            <div className="card">
                <img src={props.image} />
                <div className="">
                    <h3>{props.name}</h3>
                    <p>{props.description}</p>
                    <p className={activeClass}>{props.isActive ? "Calisan" : "Ayrıldı"}</p>
                </div>
            </div>
        </li>
    )
}

createRoot(rootElement).render(
    <StrictMode>
        <App />
    </StrictMode>
);