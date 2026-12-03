import { Input, Col, Button } from "reactstrap";

function EmployeeItem(props) {

    function handleEditClick() {
        props.onEditClickItem(props.employeeItem)
    }

    function handleDeleteClick() {
        props.onDeleteClick(props.employeeItem)
    }
    return (
        <>
            <tr>
                <th scope="row">
                    <Input 
                    type="checkbox"
                    id="checkbox1"
                    checked={props.isSelected}
                    onChange={()=>props.onToggleSelect(props.employeeItem.id)}
                    />
                </th>
                <td>{props.employeeItem.name}</td>
                <td>{props.employeeItem.email}</td>
                <td>{props.employeeItem.address}</td>
                <td>{props.employeeItem.phone}</td>
                <td>{props.employeeItem.gender}</td>
                <td>{props.employeeItem.department}</td>
                <td>
                    <Col>
                        <Button onClick={handleEditClick} className="bg-warning m-2 border-0" type="text">Güncelle</Button>
                        <Button onClick={handleDeleteClick} className="bg-danger border-0" type="text">Sil</Button>
                    </Col>
                </td>
            </tr>
        </>
    );
}

export default EmployeeItem;