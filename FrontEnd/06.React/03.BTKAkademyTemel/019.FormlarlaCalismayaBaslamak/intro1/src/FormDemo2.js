import { Component } from "react";
import { Button, Form, FormGroup, Label, Input } from "reactstrap";
import alertfy from "alertifyjs";

class FormDemo2 extends Component {
    state = { email: "", password: "", city: "", description: "" }
    hadlerChange = event => {
        let name = event.target.name;
        let value = event.target.value;
        this.setState({ [name]: value });
    }
    handlerSubmit = event => {
        event.preventDefault();
        alertfy.success(this.state.email + "added to db!");
        alertfy.success(this.state.password + "added to db!");
        alertfy.success(this.state.description + "added to db!");
        alertfy.success(this.state.city + "added to db!");
    }
    render() {
        return (
            <div>
                <Form onSubmit={this.handlerSubmit}>
                    <FormGroup>
                        <Label for="email">Email</Label>
                        <Input type="email" name="email" id="email" placeholder="Enter Email.." onChange={this.hadlerChange}></Input>
                    </FormGroup>
                    <FormGroup>
                        <Label for="password">Password</Label>
                        <Input type="password" name="password" id="password" placeholder="Enter Password.." onChange={this.hadlerChange}></Input>
                    </FormGroup>

                    <FormGroup>
                        <Label for="description">Description</Label>
                        <Input type="description" name="description" id="description" placeholder="Enter description.." onChange={this.hadlerChange}></Input>
                    </FormGroup>

                    <FormGroup>
                        <Label for="city">City</Label>
                        <Input type="select" name="city" id="city" onChange={this.hadlerChange}>
                            <option>Ordu</option>
                            <option>İstanbul</option>
                            <option>Ankara</option>
                        </Input>
                    </FormGroup>
                    <Button type="submit">Save</Button>

                </Form>
            </div>
        );
    }
}

export default FormDemo2;