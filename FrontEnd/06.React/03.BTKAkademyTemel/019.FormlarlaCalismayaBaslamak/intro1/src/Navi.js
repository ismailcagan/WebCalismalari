import React, { Component } from 'react';
import {
    Collapse,
    Navbar,
    NavbarToggler,
    NavbarBrand,
    Nav,
    NavItem,
    NavLink,
} from 'reactstrap';
import { Link } from "react-router-dom";
import CartSummary from './CartSummary';

class Navi extends Component {
    state = {
        isOpen: false
    };

    toggle = () => {
        this.setState({ isOpen: !this.state.isOpen });
    };

    render() {
        return (
            <div>
                <Navbar color='secondary' dark expand="md" style={{ marginBottom: '20px', padding: '10px' }}>
                    <NavbarBrand href="/">Northwint App</NavbarBrand>
                    <NavbarToggler onClick={this.toggle} />
                    <Collapse isOpen={this.state.isOpen} navbar>
                        <Nav className="me-auto" navbar>
                            <NavLink>
                                <Link style={{ color: "white" }} to="/form1">From Demo 1</Link>
                            </NavLink>
                            <NavLink>
                                <Link style={{ color: "white" }} to="/form2">From Demo 2</Link>
                            </NavLink>
                            <NavItem>
                                <NavLink href="https://github.com/reactstrap/reactstrap">
                                    GitHub
                                </NavLink>
                            </NavItem>
                        </Nav>
                        <CartSummary
                            removeFromCart={this.props.removeFromCart}
                            cart={this.props.cart} />
                    </Collapse>
                </Navbar>
            </div>
        );
    }
}

export default Navi;
