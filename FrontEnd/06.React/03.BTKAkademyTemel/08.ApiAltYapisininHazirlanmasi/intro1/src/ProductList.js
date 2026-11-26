import React, { Component } from 'react';

class ProductList extends Component {
    
    render() { 
        return (
            <div>
                <h2>{this.props.ınfo.title} - {this.props.currentCategory}</h2>
                
            </div>
        );
    }
}
 
export default ProductList;