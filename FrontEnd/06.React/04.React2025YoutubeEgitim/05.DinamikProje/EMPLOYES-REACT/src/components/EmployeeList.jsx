import { Table, Input } from 'reactstrap';
import EmployeeItem from './EmployeeItem';

function EmployeeList(props) {
    function toggleSelectAll(event) {
        if (event.target.checked) {
            props.setSelectedEmployees(props.employees.map(emp => emp.id));
        } else {
            props.setSelectedEmployees([]);
        }
    }

    function toogleSelectEmployee(employeeId) {
        props.setSelectedEmployees(prevSelected =>
            prevSelected.includes(employeeId)
                ? prevSelected.filter(id => id !== employeeId)
                : [...prevSelected, employeeId]
        );
        // ❌ buradaki setSelectedEmployees([]) SİLİNDİ
    }

    const allSelected =
        props.employees.length > 0 &&
        props.selectedEmployees.length === props.employees.length;   // ← doğru property adı

    return (
        <div>
            <Table bordered hover size="sm" striped>
                <thead>
                    <tr>
                        <th>
                            <Input
                                type="checkbox"
                                checked={allSelected}
                                onChange={toggleSelectAll}
                            />
                        </th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Adress</th>
                        <th>Phone</th>
                        <th>Gender</th>
                        <th>Department</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {props.employees.map(employee => (
                        <EmployeeItem
                            key={employee.id}
                            employeeItem={employee}
                            onEditClickItem={props.onEditClickItemList}
                            onDeleteClick={props.onDeleteClickItemList}
                            isSelected={props.selectedEmployees.includes(employee.id)}   // ← doğru
                            onToggleSelect={toogleSelectEmployee}
                        />
                    ))}
                </tbody>
            </Table>
        </div>
    );
}

export default EmployeeList;