import { useState, useEffect } from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter, Button, FormGroup, Label, Input, Form, } from 'reactstrap';

function EditModalEmployee(props) {
    //alert(props.employee)

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
        phone: "",
        gender: "",
        department: ""
    });

    useEffect(() => {
        if (props.employee) {
            setFormData(props.employee)
        }
    }, [props.employee])



    function HandleChange(event) {
        const { name, value } = event.target
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }))
    }

    function HandleSubmit(event) {
        event.preventDefault();
        //alert(formData.name)

        event.preventDefault();
        props.onEditEmployee(formData)
        props.onCloseEditModal();
        setFormData({
            name: "",
            email: "",
            address: "",
            phone: "",
            gender: "",
            department: ""
        })

    }

    return (

        <Modal isOpen={props.isOpen} toggle={props.onCloseEditModal}>
            <ModalHeader>Çalışan Formu</ModalHeader>

            <ModalBody>
                <Form id="employeeForm" onSubmit={HandleSubmit}>
                    <FormGroup>
                        <Label for="name">Ad Soyad</Label>
                        <Input
                            id="name"
                            type="text"
                            placeholder="Ad bilgisi ..."
                            required
                            name="name"
                            value={formData.name}
                            onChange={HandleChange}
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="email">E-posta</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="E-Posta bilgisi ..."
                            name="email"
                            value={formData.email}
                            onChange={HandleChange}
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="address">Adres</Label>
                        <Input
                            id="address"
                            type="text"
                            placeholder="Adres bilgisi ..."
                            name="address"
                            value={formData.address}
                            onChange={HandleChange}
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="phone">Telefon</Label>
                        <Input
                            id="phone"
                            type="tel"
                            placeholder="Telefon bilgisi ..."
                            name="phone"
                            value={formData.phone}
                            onChange={HandleChange}
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label className="d-block mb-2">Gender</Label>
                        <div className="d-flex gap-3">
                            <FormGroup check>
                                <Label check>
                                    <Input
                                        type="radio"
                                        name="gender"
                                        value="male"
                                        checked={formData.gender === "male"}
                                        onChange={HandleChange}
                                    />{" "}
                                    Male
                                </Label>
                            </FormGroup>
                            <FormGroup check>
                                <Label check>
                                    <Input
                                        type="radio"
                                        name="gender"
                                        value="female"
                                        checked={formData.gender === "female"}
                                        onChange={HandleChange}
                                    />{" "}
                                    Female
                                </Label>
                            </FormGroup>
                        </div>
                    </FormGroup>

                    <FormGroup>
                        <Label for="department">Department</Label>
                        <Input
                            id="department"
                            type="select"
                            name="department"
                            value={formData.department}
                            onChange={HandleChange}
                        >
                            <option value="" disabled>Seçiniz...</option>
                            <option value="Yazılım">Yazılım</option>
                            <option value="İK">İnsan Kaynakları</option>
                            <option value="Satış">Satış</option>
                            <option value="Pazarlama">Pazarlama</option>
                        </Input>
                    </FormGroup>
                </Form>
            </ModalBody>

            <ModalFooter>
                <Button type="button" color="secondary" onClick={props.onCloseEditModal}>Cancel</Button>
                <Button type="submit" form="employeeForm" color="primary">Save Cahanges</Button>
            </ModalFooter>
        </Modal>
    );
}

export default EditModalEmployee;