import { createRoot } from "react-dom/client";

const rootElement = document.querySelector("#root");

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