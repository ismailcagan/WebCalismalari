import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
    Navbar,
    NavbarBrand,
    NavbarToggler,
    Collapse,
    Nav,
    NavItem,
} from 'reactstrap';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Navbar
            color="dark"
            dark
            expand="md"
            container="fluid"
            className="py-3"
        >
            <NavbarBrand tag={Link} to="/">
                🛒 Benim Mağazam
            </NavbarBrand>

            <NavbarToggler onClick={() => setIsOpen(!isOpen)} />

            <Collapse isOpen={isOpen} navbar>
                <Nav className="mx-auto gap-4" navbar>
                    <NavItem>
                        <NavLink tag={Link} to="/" className="nav-link">
                            Anasayfa
                        </NavLink>
                    </NavItem>
                    <NavItem>
                        <NavLink tag={Link} to="/about" className="nav-link">
                            Hakkımızda
                        </NavLink>
                    </NavItem>
                    <NavItem>
                        <NavLink tag={Link} to="/products" className="nav-link">
                            Ürünlerimiz
                        </NavLink>
                    </NavItem>
                    <NavItem>
                        <NavLink tag={Link} to="/contact" className="nav-link">
                            İletişim
                        </NavLink>
                    </NavItem>
                </Nav>
            </Collapse>
        </Navbar>
    );
}