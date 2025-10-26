const express = require('express');
const app = express();

const fs = require('fs');
let todoList = [];
let count = 1;
app.use(express.json());

app.get('/todos', (req, res) => {
  res.json(todoList)
});

app.post('/todos', (req, res) => {
  let todo1 = {
    id: count++,
    title: req.body.title,
    status: false
  };
  todoList.push(todo1);
  res.json(todoList);

});

app.put('/todos', (req, res) => {
  const todo = todoList.find(todo => todo.id === req.body.id);
  if (todo) {
    todo.title = req.body.title;
    return res.json(todoList);
  }
  else {
    res.status(404).send('todo not found');
  }
})

app.delete('/todos', (req, res) => {
  const index = todoList.findIndex(todo => todo.id === req.body.id);
  if (index !== -1) {
    todoList.splice(index, 1);
    res.status(200).json(todoList);
  } else {
    res.status(404).send('todo not found');
  }
})

app.listen(3000);
