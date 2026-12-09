import { Container, Card, CardBody } from 'reactstrap';
import TodoCreate from './components/TodoCreate';
import TodoList from './components/TodoList';
import { useState } from 'react';

function App() {

  const [todos, setTodos] = useState([])

  const createTodo = (newTodo) => {
    setTodos([...todos, newTodo])

  }

  const deleteTodo = (todoId) => {
    setTodos([...todos.filter((todo) => todo.id !== todoId)]) // id leri eşit olanları siliyor
  }

  const updateTodo =(newTodo)=>{
    const updatedTodos = todos.map((todo) =>{
      if(todo.id !== newTodo.id) return todo;

      else{
        return newTodo
      }
    })
    setTodos([...updatedTodos])
  }

  return (
    <Container>
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: '100vh' }}
      >
        <Card
          className="shadow"
          style={{
            width: '100%',
            maxWidth: '500px',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: 'none',
            borderRadius: '16px',
            padding: '10px',
          }}
        >
          <CardBody className="p-4">
            <TodoCreate onCreateTodo={createTodo} />
            <TodoList todo={todos} onRemoveTodo ={deleteTodo} updateTodo={updateTodo}/>
          </CardBody>
        </Card>
      </div>
    </Container>
  );
}

export default App;