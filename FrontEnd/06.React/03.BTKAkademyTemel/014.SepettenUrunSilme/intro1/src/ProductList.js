import React, { Component } from 'react';
import { Table,Button } from "reactstrap";

class ProductList extends Component {

   

    render() {
        return (
            <div>
                <h2>{this.props.ınfo.title} - {this.props.currentCategory}</h2>
                <Table>
                    <thead>
                        <tr>
                            <th>id</th>
                            <th>Product Name</th>
                            <th>Unit Price</th>
                            <th>Quantity Per Unit</th>
                            <th>Units In Stoks</th>
                            <th>Sepete Ekle</th>
                        </tr>
                    </thead>
                    <tbody>
                        {this.props.products.map(product => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>{product.productName}</td>
                                <td>{product.unitPrice}</td>
                                <td>{product.quantityPerUnit}</td>
                                <td>{product.unitsInStock}</td>
                                <td> <Button onClick={()=>this.props.addToCard(product)} color="info">Sepete Ekle</Button></td>
                            </tr>
                        ))}
                    </tbody>
                </Table>

            </div>
        );
    }
}

export default ProductList;