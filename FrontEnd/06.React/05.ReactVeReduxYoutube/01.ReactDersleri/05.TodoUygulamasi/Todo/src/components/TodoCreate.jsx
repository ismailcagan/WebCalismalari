import { useState } from 'react';
import { Input, Button } from 'reactstrap';

export default function TodoCreate({ onCreateTodo }) {

    const [newTodo, setNewTodo] = useState("");

    const clearInput = () => {
        setNewTodo("")
    }

    const createTodo = () => {

        if (!newTodo) return;

        const request = {
            id: Math.floor(Math.random() * 9999999),
            content: newTodo
        }
        onCreateTodo(request)
        clearInput()
    }


    return (
        <>
            <Input
                type="text"
                placeholder="Yeni görev yaz..."
                className="mb-2"

                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
            />
            <Button color="primary" block className="mb-3"
                onClick={createTodo}
            >
                + Ekle
            </Button>
        </>
    );
}