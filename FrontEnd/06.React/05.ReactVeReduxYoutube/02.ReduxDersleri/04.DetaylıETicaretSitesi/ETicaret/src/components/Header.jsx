import { useState,useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Navbar,
    NavbarBrand,
    Collapse,
    Nav,
    NavItem,
    Input,
    Button,
    Badge,
} from 'reactstrap';
import { FaShoppingCart, FaSun, FaMoon } from 'react-icons/fa';

export default function Header() {

    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        const root = document.getElementById("root");
        if (darkMode) {
            root.style.background = "black";
            root.style.color = "white";
        } else {
            root.style.background = "white";
            root.style.color = "black";
        }
    }, [darkMode]);

    const changeTheme = () => setDarkMode(!darkMode);

    return (
        <Navbar
            color={darkMode ? "dark" : "light"}
            dark={darkMode}
            expand="md"
            container="fluid"
            className="shadow-sm py-3"
        >
            {/* SOL: Logo + Yazı */}
            <NavbarBrand tag={Link} to="/" className="d-flex align-items-center gap-2">
                <FaShoppingCart size={28} color="#0d6efd" />
                <span className="fw-bold fs-4">E-Ticaret</span>
            </NavbarBrand>

            {/* ORTA: Arama Input */}
            <Nav className="mx-auto my-2 my-md-0" navbar>
                <NavItem style={{ width: '300px', maxWidth: '100%' }}>
                    <Input
                        type="search"
                        placeholder="Ürün ara..."
                        className="rounded-pill"
                    />
                </NavItem>
            </Nav>

            {/* SAĞ: Sepet + Tema */}
            <Nav className="ms-auto align-items-center gap-2" navbar>
                <NavItem>
                    <Button color="link" className="position-relative p-0 me-3">
                        <FaShoppingCart size={22} className={darkMode ? 'text-light' : 'text-dark'} />
                        <Badge
                            color="danger"
                            pill
                            className="position-absolute top-0 start-100 translate-middle"
                        >
                            0
                        </Badge>
                    </Button>
                </NavItem>

                <NavItem>
                    <Button
                        color="link"
                        className="p-0"
                        onClick={changeTheme}
                    >
                        {
                            darkMode ?  <FaSun size={22} className="text-warning" onClick={changeTheme} /> : <FaMoon size={22} className="text-dark" color={darkMode ? "dark":"light"} onClick={changeTheme} /> 
                        }
                    </Button>
                </NavItem>
            </Nav>
        </Navbar>
    );
}