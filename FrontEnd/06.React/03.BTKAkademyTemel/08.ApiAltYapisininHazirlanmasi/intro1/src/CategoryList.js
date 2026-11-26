import React, { Component } from 'react';
import { ListGroup, ListGroupItem } from 'reactstrap';

class CategoryList extends Component {
    constructor(props) {
        super(props)
        this.state = {
            categories: [
                { categoryId: 1, categoryName: "Beverages" },
                { categoryId: 2, categoryName: "condiment" },
            ],
            // currentCategory: ""
        }
    }
    // changeCategory = (category) => {
    //     this.setState({ currentCategory: category.categoryName })
    // }
    render() {
        return (
            <div>
                <h2>{this.props.ınfo.title}</h2>
                <ListGroup>
                    {
                        this.state.categories.map(category => (

                            <ListGroupItem  onClick={() => this.props.changeCategory(category)} key={category.categoryId}>
                                {category.categoryName}
                            </ListGroupItem>
                        ))
                    }

                </ListGroup>
                <h4>{this.props.currentCategory}</h4>
            </div>

        );
    }
}

export default CategoryList;
