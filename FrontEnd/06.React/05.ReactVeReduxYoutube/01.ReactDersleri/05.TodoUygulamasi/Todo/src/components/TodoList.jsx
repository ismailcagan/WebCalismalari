import { Card, CardBody, ListGroup } from 'reactstrap';
import Todo from './Todo';

export default function TodoList({ todo, onRemoveTodo,updateTodo }) {
    return (
        <Card
            className="shadow"
            style={{
                width: '100%',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: 'none',
                borderRadius: '16px',
            }}
        >
            <CardBody className="p-4">
                <h4 className="text-center mb-4">📝 Yapılacaklar</h4>
                {
                    todo && todo.map((todoitem) => (
                        <ListGroup key={todoitem.id}>
                            <Todo item={todoitem} onRemoveTodo={onRemoveTodo} updateTodo={updateTodo} />

                        </ListGroup>
                    ))
                }
            </CardBody>
        </Card>
    );
}