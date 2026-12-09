import { useState } from 'react';
import { ListGroupItem, Button, Input } from 'reactstrap';

export default function Todo({ item, onRemoveTodo, updateTodo }) {

    const removeTodo = () => {
        onRemoveTodo(item.id)
    }

    const [editTable, setEditTable] = useState(false)
    const [editTodo, setEditTodo] = useState(item.content)

    const updateTodom = () => {
        const request = {
            id:item.id,
            content : editTodo
        }
        updateTodo(request)
        setEditTable(false)
    }

    return (
        <ListGroupItem>
            <div className="d-flex justify-content-between align-items-center">

                {
                    editTable ? <span><Input type="text" className="mb-2" value={editTodo} onChange={(e) => setEditTodo(e.target.value)} /></span> : <span> {item.content} </span>
                }

                <div>
                    <Button color="danger" size="sm"
                        onClick={removeTodo}
                    >
                        Sil
                    </Button>
                    {
                        editTable ? <Button color='success' size='sm' className='mx-1'
                            onClick={updateTodom}
                        >OK</Button> :

                            <Button color="warning" size="sm" className="me-1"
                                onClick={() => setEditTable(true)}
                            > Güncelle </Button>
                    }

                </div>
            </div>
        </ListGroupItem>
    );
}